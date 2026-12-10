"""PDF text extractor for subset-encoded exports.

Inflates content streams, walks the text operators in order, tracks the text
matrix so real line breaks survive, and recovers each font's encoding either
from its /ToUnicode CMap or, when there is none, by solving for the constant
glyph-id offset that makes the page look most like English.
"""
import re, struct, sys, zlib
from collections import Counter

data = open(sys.argv[1], 'rb').read()


def inflate(raw):
    for attempt in (raw, raw.lstrip(b'\r\n'), raw[1:], raw[2:]):
        try:
            return zlib.decompress(attempt)
        except Exception:
            pass
        try:
            d = zlib.decompressobj()
            out = d.decompress(attempt)
            if out:
                return out
        except Exception:
            pass
    return None


objs = {}
for m in re.finditer(rb'(\d+)\s+(\d+)\s+obj\b', data):
    end = data.find(b'endobj', m.end())
    objs[int(m.group(1))] = data[m.end():end if end != -1 else len(data)]


def stream_of(body):
    s = body.find(b'stream')
    if s == -1:
        return None
    head, s = body[:s], s + 6
    if body[s:s + 2] == b'\r\n':
        s += 2
    elif body[s:s + 1] in (b'\n', b'\r'):
        s += 1
    e = body.find(b'endstream', s)
    raw = body[s:e if e != -1 else len(body)]
    return inflate(raw) if b'FlateDecode' in head else raw


def parse_cmap(txt):
    table = {}
    for blk in re.findall(rb'beginbfchar(.*?)endbfchar', txt, re.S):
        for src, dst in re.findall(rb'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            table[int(src, 16)] = ''.join(
                chr(int(dst[i:i + 4], 16)) for i in range(0, len(dst), 4))
    for blk in re.findall(rb'beginbfrange(.*?)endbfrange', txt, re.S):
        for lo, hi, dst in re.findall(
                rb'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            a, b, base = int(lo, 16), int(hi, 16), int(dst, 16)
            for k in range(a, min(b, a + 65535) + 1):
                table[k] = chr(base + k - a)
    return table


cmaps = {}
for num, body in objs.items():
    st = stream_of(body) if (b'beginbfchar' in body or b'beginbfrange' in body
                             or b'/ToUnicode' in body) else None
    if st and (b'beginbfchar' in st or b'beginbfrange' in st):
        cmaps[num] = parse_cmap(st)

def ttf_gid_to_unicode(prog):
    """Read the embedded TrueType's own cmap and invert it.

    With Identity-H encoding the code in the content stream *is* the glyph
    id, so this gives an exact mapping and removes all the guesswork. Worth
    the parsing: shifts of +/-32 are otherwise genuinely ambiguous — both
    "download ... apk" and "DOWNLOAD ... APK" read as plausible English.
    """
    try:
        if len(prog) < 12:
            return {}
        num_tables = struct.unpack_from('>H', prog, 4)[0]
        cmap_off = None
        for i in range(num_tables):
            o = 12 + i * 16
            tag, _, off, _ln = struct.unpack_from('>4sIII', prog, o)
            if tag == b'cmap':
                cmap_off = off
                break
        if cmap_off is None or cmap_off + 4 > len(prog):
            return {}

        n_sub = struct.unpack_from('>H', prog, cmap_off + 2)[0]
        best = None
        for i in range(n_sub):
            pid, eid, sub_off = struct.unpack_from('>HHI', prog, cmap_off + 4 + i * 8)
            rank = {(3, 10): 0, (3, 1): 1, (0, 4): 2, (0, 3): 2, (3, 0): 3}.get((pid, eid), 4)
            if best is None or rank < best[0]:
                best = (rank, cmap_off + sub_off)
        if best is None:
            return {}
        off = best[1]
        fmt = struct.unpack_from('>H', prog, off)[0]
        out = {}

        if fmt == 4:
            seg_x2 = struct.unpack_from('>H', prog, off + 6)[0]
            seg = seg_x2 // 2
            ends = off + 14
            starts = ends + seg_x2 + 2
            deltas = starts + seg_x2
            ranges = deltas + seg_x2
            for s in range(seg):
                end = struct.unpack_from('>H', prog, ends + s * 2)[0]
                start = struct.unpack_from('>H', prog, starts + s * 2)[0]
                delta = struct.unpack_from('>h', prog, deltas + s * 2)[0]
                ro = struct.unpack_from('>H', prog, ranges + s * 2)[0]
                if start > end or end == 0xFFFF and start == 0xFFFF:
                    continue
                for u in range(start, min(end, start + 20000) + 1):
                    if ro == 0:
                        g = (u + delta) & 0xFFFF
                    else:
                        gp = ranges + s * 2 + ro + (u - start) * 2
                        if gp + 2 > len(prog):
                            continue
                        g = struct.unpack_from('>H', prog, gp)[0]
                        if g:
                            g = (g + delta) & 0xFFFF
                    if g and g not in out:
                        out[g] = chr(u)

        elif fmt == 12:
            n_groups = struct.unpack_from('>I', prog, off + 12)[0]
            for i in range(min(n_groups, 10000)):
                o = off + 16 + i * 12
                sc, ec, sg = struct.unpack_from('>III', prog, o)
                for u in range(sc, min(ec, sc + 20000) + 1):
                    g = sg + (u - sc)
                    if g not in out:
                        out[g] = chr(u)
        return out
    except Exception:
        return {}


def resolve(body, key):
    m = re.search(rb'/' + key + rb'\s+(\d+)\s+\d+\s+R', body)
    return objs.get(int(m.group(1)), b'') if m else b''


font_cmap = {}
for num, body in objs.items():
    for fname, ref in re.findall(rb'/([A-Za-z0-9_+.-]+)\s+(\d+)\s+\d+\s+R', body):
        name = fname.decode('latin-1')
        fobj = objs.get(int(ref), b'')
        if not fobj or name in font_cmap:
            continue

        # 1. the embedded font program is authoritative
        desc = resolve(fobj, b'FontDescriptor')
        if not desc:
            md = re.search(rb'/DescendantFonts\s*\[\s*(\d+)\s+\d+\s+R', fobj)
            if md:
                desc = resolve(objs.get(int(md.group(1)), b''), b'FontDescriptor')
        if desc:
            mf = re.search(rb'/FontFile2\s+(\d+)\s+\d+\s+R', desc)
            if mf:
                prog = stream_of(objs.get(int(mf.group(1)), b''))
                if prog:
                    table = ttf_gid_to_unicode(prog)
                    if len(table) > 8:
                        font_cmap[name] = table
                        continue

        # 2. fall back to the PDF's own /ToUnicode CMap
        mu = re.search(rb'/ToUnicode\s+(\d+)\s+\d+\s+R', fobj)
        if mu and int(mu.group(1)) in cmaps:
            font_cmap[name] = cmaps[int(mu.group(1))]

ESC = {b'n': '\n', b'r': '\r', b't': '\t', b'b': '\b', b'f': '\f',
       b'(': '(', b')': ')', b'\\': '\\'}


def lit_codes(s):
    out, i = [], 0
    while i < len(s):
        c = s[i:i + 1]
        if c == b'\\':
            nxt = s[i + 1:i + 2]
            if nxt in ESC:
                out.append(ord(ESC[nxt])); i += 2; continue
            if nxt.isdigit():
                j, oc = i + 1, b''
                while j < len(s) and len(oc) < 3 and s[j:j + 1].isdigit():
                    oc += s[j:j + 1]; j += 1
                out.append(int(oc, 8)); i = j; continue
            if nxt in (b'\n', b'\r'):
                i += 2; continue
            out.append(ord(nxt)); i += 2; continue
        out.append(ord(c)); i += 1
    return out


def hex_codes(hx):
    """Identity-H subset fonts write 2-byte glyph ids; simple fonts write 1."""
    hx = re.sub(rb'\s', b'', hx)
    if len(hx) % 4 == 0 and len(hx) >= 4:
        return [int(hx[i:i + 4], 16) for i in range(0, len(hx), 4)]
    if len(hx) % 2:
        hx += b'0'
    return [int(hx[i:i + 2], 16) for i in range(0, len(hx), 2)]


# Glyph id 3 is the conventional space in subset-embedded TrueType fonts.
SPACE_GIDS = {3}

NUM = r'-?[\d.]+'
OPS = re.compile(
    rb'/([A-Za-z0-9_+.-]+)\s+[\d.]+\s+Tf'
    rb'|(' + NUM.encode() + rb')\s+(' + NUM.encode() + rb')\s+(Td|TD)'
    rb'|' + NUM.encode() + rb'\s+' + NUM.encode() + rb'\s+' + NUM.encode() +
    rb'\s+' + NUM.encode() + rb'\s+(' + NUM.encode() + rb')\s+(' +
    NUM.encode() + rb')\s+Tm'
    rb'|(T\*)|(BT)'
    rb'|\[((?:\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f\s]*>|' + NUM.encode() +
    rb'|\s)*)\]\s*TJ'
    rb'|(\((?:\\.|[^\\()])*\))\s*(?:Tj|\'|")'
    rb'|<([0-9A-Fa-f\s]+)>\s*Tj', re.S)

STR_IN_TJ = re.compile(rb'\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f\s]*>|-?[\d.]+')

# ---- pass 1: gather raw code sequences so encodings can be solved ----
events = []   # (kind, payload)
raw_codes = Counter()
cur_font = None

for num in sorted(objs):
    st = stream_of(objs[num])
    if not st or (b'Tj' not in st and b'TJ' not in st):
        continue
    for m in OPS.finditer(st):
        if m.group(1):
            cur_font = m.group(1).decode('latin-1')
            events.append(('font', cur_font))
        elif m.group(4):
            events.append(('move', (float(m.group(2)), float(m.group(3)))))
        elif m.group(6) is not None:
            events.append(('abs', (float(m.group(5)), float(m.group(6)))))
        elif m.group(7) or m.group(8):
            events.append(('nl', None))
        elif m.group(9) is not None:
            codes = []
            for tok in STR_IN_TJ.finditer(m.group(9)):
                t = tok.group(0)
                if t.startswith(b'('):
                    codes.extend(lit_codes(t[1:-1]))
                elif t.startswith(b'<'):
                    codes.extend(hex_codes(t[1:-1]))
                else:
                    if float(t) < -180:
                        codes.append(32)
            events.append(('text', (cur_font, codes)))
            raw_codes.update(codes)
        elif m.group(10):
            codes = lit_codes(m.group(10)[1:-1])
            events.append(('text', (cur_font, codes)))
            raw_codes.update(codes)
        elif m.group(11):
            codes = hex_codes(m.group(11))
            events.append(('text', (cur_font, codes)))
            raw_codes.update(codes)

# ---- solve the constant offset per font (only where no ToUnicode) ----
GOOD = set(map(ord, "etaoinshrdlucmfwypvbgkjqxz"
                    "ETAOINSHRDLUCMFWYPVBGKJQXZ"
                    "0123456789 .,:;!?'\"()-/&%+"))


BIGRAMS = set("""th he in er an re on at en nd ti es or te of ed is it al ar
st to nt ng se ha as ou io le ve co me de hi ri ro ic ne ea ra ce li ch ll be
ma si om ur ad ow pk ap do lo wn""".split())


def best_offset(runs):
    """Pick the glyph-id offset whose decoding reads most like English.

    Counting printable characters alone is not enough: a shift that is a few
    places out still yields all-lowercase nonsense ("grzqordg" for
    "download"). Scoring letter pairs against common English bigrams breaks
    that tie."""
    codes = Counter()
    for r in runs:
        codes.update(c for c in r if c != 32 and c not in SPACE_GIDS)
    if not codes:
        return 0
    cands = []
    for off in range(0, max(codes) + 1):
        sc = 0
        for c, n in codes.items():
            u = c - off
            if 32 <= u <= 126:
                sc += n * (3 if u in GOOD else 1)
            elif c < 32:
                sc += n
            else:
                sc -= n * 2
        cands.append((sc, off))
    cands.sort(reverse=True)

    # These exports position every glyph separately, so a "run" is usually a
    # single character. Flatten them into one stream or no letter pair ever
    # forms and the bigram test silently measures nothing.
    flat = [c for r in runs for c in r]

    def bigram_score(off):
        hits = 0
        for r in (flat,):
            s = ''.join(
                ' ' if (c == 32 or c in SPACE_GIDS)
                else (chr(c - off) if 32 <= c - off <= 126 else '\x00')
                for c in r)
            # Case matters here: lower-casing would make a shift of +/-32
            # score identically to the right one, which is exactly the
            # mistake that turns "About" into "!BOUT".
            for i in range(len(s) - 1):
                if s[i:i + 2] in BIGRAMS:
                    hits += 1
        return hits

    # Re-rank the offsets that were close on the printability test.
    top = [off for _, off in cands[:12]]
    return max(top, key=bigram_score)


per_font = {}
for kind, payload in events:
    if kind == 'text':
        f, codes = payload
        if f in font_cmap:
            continue
        per_font.setdefault(f, []).append(codes)

offsets = {f: best_offset(c) for f, c in per_font.items()}


def decode(font, codes):
    cm = font_cmap.get(font)
    if cm:
        return ''.join(cm.get(c, ' ' if c == 32 else '') for c in codes)
    off = offsets.get(font, 0)
    out = []
    for c in codes:
        if c == 32 or c in SPACE_GIDS:
            out.append(' ')
        else:
            u = c - off
            out.append(chr(u) if 32 <= u <= 0x10FFFF else '')
    return ''.join(out)


# ---- pass 2: lay the text out using the tracked y position ----------
lines, cur = [], []
y = None
for kind, payload in events:
    if kind == 'nl':
        if cur:
            lines.append(''.join(cur)); cur = []
    elif kind == 'abs':
        nx, ny = payload
        if y is not None and abs(ny - y) > 1.5 and cur:
            lines.append(''.join(cur)); cur = []
        y = ny
    elif kind == 'move':
        dx, dy = payload
        if y is None:
            y = 0.0
        if abs(dy) > 1.5 and cur:
            lines.append(''.join(cur)); cur = []
        y += dy
    elif kind == 'text':
        f, codes = payload
        cur.append(decode(f, codes))
if cur:
    lines.append(''.join(cur))

out = '\n'.join(l.rstrip() for l in lines)
out = re.sub(r'[ \t]{2,}', ' ', out)
out = re.sub(r'\n{3,}', '\n\n', out)
print(out.strip())
