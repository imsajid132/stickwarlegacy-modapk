# Screenshot kahan add karna hai

## 1. Jo pehle se lage hue hain — inhe haath mat lagana

| Screenshot | Page | Section |
|---|---|---|
| gems-skins | Homepage | Mod working proof |
| army-320 | Homepage | Mod working proof |
| army-320-night | Homepage | Mod working proof |
| spells-shop | Homepage | Mod working proof |
| battle-night | Homepage | What is Stick War: Legacy about? |
| level-map | Homepage | What is Stick War: Legacy about? |
| virustotal | Homepage | Is Stick War Legacy Mod APK safe? |
| iap-shop | Original APK page | In-app purchases |

Total 8. Ye sab chal rahe hain, inme kuch nahi karna.

---

## 2. Khali jagah — sirf EK hai

**Page:** Mod Menu
**File:** `src/pages/stick-war-legacy-mod-menu.astro`
**Section:** "How to open and use the Mod Menu"

Wahan abhi ek peela TO ADD ka box hai jisme likha hai:

> Add one screenshot per step: icon, open menu, option turned on, battle with God Mode.

**Yahan 4 screenshot jaane hain:**

1. Menu ka floating icon (bina chhue)
2. Menu khula hua, options ki list dikhti hui
3. Koi ek option ON kiya hua (toggle ka rang badla hua)
4. Battle chal rahi ho, God Mode ON ke saath

Bas. Poori site me aur kahin screenshot ki jagah khali nahi hai.

*(Usi page pe ek "Watch the Mod Menu in action" section bhi hai — wo video ke
liye hai, screenshot ke liye nahi. Abhi chhod dein.)*

---

## 3. Ek screenshot add karne ka tareeka

### Step 1 — file ka naam

Screenshot ka naam chhota aur saaf rakhein, bina space ke. Jaise:

    menu-icon.jpg
    menu-open.jpg
    god-mode-on.jpg
    god-mode-battle.jpg

### Step 2 — WebP me badalna

**Ye wala step thoda tangy hai.** Site har screenshot ko WebP me, do size me
rakhti hai — bade screen ke liye 1200 aur phone ke liye 600. Isliye ek
screenshot se do file banti hain:

    public/screenshots/menu-icon-1200.webp
    public/screenshots/menu-icon-600.webp

Agar ye step mushkil lage to mujhe bata dein — main ek command bana dunga
jisme aap bas file folder me daalenge aur baaki apne aap ho jayega.

### Step 3 — page me likhna

`src/pages/stick-war-legacy-mod-menu.astro` kholein. Line 134 ke aas-paas
ye line milegi:

    <Todo text={openStepsTodo} />

Usko mita ke uski jagah ye paste kar dein:

    <Shots
      shots={[
        {
          name: 'menu-icon',
          alt: 'Floating Mod Menu icon on the left side of the battle screen',
          caption: 'Menu ka icon, battle screen ke kinare pe.',
        },
        {
          name: 'menu-open',
          alt: 'Mod Menu panel open, showing the list of options',
          caption: 'Icon tap karte hi panel khulta hai.',
        },
        {
          name: 'god-mode-on',
          alt: 'God Mode toggle switched on inside the Mod Menu',
          caption: 'God Mode ON.',
        },
        {
          name: 'god-mode-battle',
          alt: 'Battle running with God Mode on, units not taking damage',
          caption: 'God Mode chaalu, units nahi mar rahe.',
        },
      ]}
    />

**Dhyan rakhne ki do baatein:**

- `name` me **sirf naam** likhna hai — `-1200.webp` ya `-600.webp` nahi.
  Site wo khud laga leti hai.
- Ek `<Shots>` do-do karke dikhata hai. Ek-ek karke chahiye to `cols={1}`
  likh dein, aise: `<Shots cols={1} shots={[...]} />`

### Step 4 — upar import

Usi file me sabse upar `<Shots` wala import hona chahiye. Agar nahi hai to
baaki imports ke saath ye line daal dein:

    import Shots from '../components/Shots.astro';

---

## Caption likhte waqt

Caption me sirf wahi likhein **jo screenshot me saaf dikh raha ho.** Jo cheez
picture me nahi hai, uska dawa caption me mat karein — wahi ek galti poore
page ka bharosa gira deti hai.
