# CartWar Design System (Mobile-first)
**Status:** Prototype UI foundation  
**Scope:** Mobile UI only (phone). No desktop polish required.  
**Goal:** Keep UI consistent and easy for coding agents to follow. Prefer reuse over invention.

---

## 0) Principles (Agent Rules)
When editing UI:
1. **Reuse existing components** before creating new ones.
2. **No hard-coded magic numbers** in components unless explicitly allowed (e.g., gradient, special illustration spacing).
3. Follow **tokens** (Tailwind theme or CSS variables) for color, radius, spacing, type.
4. If a new pattern is needed: add it here first (minimal spec), then implement.

---

## 1) Typography

### Fonts
- Display / Headline: **Fredoka**
- UI / Button / Body: **Nunito**  
  > Note: use **Nunito** (not "Munito")

### Line-height policy (important)
Figma “Auto” line-height is not stable across platforms. Use explicit values:
- **Title / Headline:** 110%
- **Button label:** 120%
- **Body:** 140%  
  - If body size is 12–13px: allow 150% for readability

### Type tokens (recommended set)
Use these as defaults; small variations are allowed if the layout requires it.

**H1 / Screen Title**
- Font: Fredoka
- Size: 36px
- Weight: 500 (Medium)
- Line-height: 110%
- Color: `--color-charcoal` (#343A3F)

**H2 / Section Title (optional)**
- Font: Fredoka
- Size: 24–28px
- Weight: 500
- Line-height: 115%
- Color: `--color-charcoal`

**Body (Default)**
- Font: Nunito
- Size: 14–16px (12px allowed for dense UI)
- Weight: 600 (SemiBold)
- Line-height: 140% (12–13px can use 150%)
- Color: `--color-charcoal`
- Secondary text: `--color-stone` (#6D7174)

**Button Label**
- Font: Nunito
- Size: 16px
- Weight: 700 (Bold)
- Line-height: 120%
- Color: White on primary

**Caption / Helper (optional)**
- Font: Nunito
- Size: 12–13px
- Weight: 600
- Line-height: 150%
- Color: `--color-stone`

---

## 2) Color Tokens

### Core palette
- Tangerine (Brand): `--color-tangerine` #FF6B06
- Green (Success): `--color-green` #0DA748
- Sky Blue (Info): `--color-sky` #83C0FA
- Charcoal (Text): `--color-charcoal` #343A3F
- Stone Grey (Secondary text): `--color-stone` #6D7174
- Cloud Grey (Borders): `--color-cloud` #DDE1E6
- Disabled Grey (Disabled UI): `--color-disabled` #969B9F

### Primary button gradient (allowed hard-coded)
- Start: #FF8F00
- End: #EB6F00
- Direction: left → right

### Semantic usage (keep consistent)
- **Primary action / CTA:** gradient
- **Success / under-budget / correct:** Green
- **Warning / over-budget / attention:** (use Tangerine, not new reds yet)
- **Neutral borders/dividers:** Cloud Grey
- **Disabled states:** Disabled Grey (remove shadow)

> Note: Avoid introducing additional reds/purples unless a feature truly requires it.

---

## 3) Radius
Use 3-tier radius tokens:
- **r-lg:** 32px (main cards, major containers, sticky CTA buttons)
- **r-md:** 16px (secondary panels, small containers)
- **r-pill:** 9999px (chips, pills)

---

## 4) Shadow / Elevation
Shadow color: black at 20–25% opacity. Keep soft and consistent.

- **Elevation 1 (subtle):** `0 4px 12px rgba(0,0,0,0.20)`
- **Elevation 2 (card):** `0 10px 24px rgba(0,0,0,0.25)`

Rules:
- Primary CTA may use **Elevation 1** (optional).
- Cards default to **Elevation 2**.
- Disabled UI: **no shadow**.

---

## 5) Spacing System (4/8 grid)
Use 4/8 grid. Preferred scale:
`4, 8, 12, 16, 20, 24, 32, 40, 48`

Guidelines:
- Page horizontal padding: **16–20**
- Card padding: **20–24**
- Vertical rhythm between major sections: **16–24**
- Item gaps in lists: **8–16**

> Flexibility note: spacing can adjust by ±4px if required to avoid overflow.

---

## 6) Layout (Mobile)
- Respect safe areas (top/bottom).
- Bottom tab bar must not cover content; main content should scroll under it with proper padding.
- Keep primary action within lower half for thumb reach.
- Prefer **one primary CTA per screen** (avoid duplicate “Next/Continue” buttons).

---

## 7) Components (Foundation)

### 7.1 Primary Button (CTA)
- Height: 52px
- Radius: 32px
- Background: gradient (#FF8F00 → #EB6F00)
- Label: Nunito 16 Bold, LH 120%, white
- Shadow: Elevation 1 optional
- States:
  - Default
  - Pressed (slightly darker or scale 0.98)
  - Disabled (no shadow, use Disabled Grey text/icon and reduce emphasis)

### 7.2 Secondary Button (optional, use sparingly)
- Background: white
- Border: 1px Cloud Grey
- Text: Charcoal
- Radius: 32px
- No heavy shadow

### 7.3 Inputs
- Height: 52px (match primary button height)
- Radius: 32px
- Border: 1px Cloud Grey
- Placeholder: Stone Grey
- Focus state: subtle (slightly darker border or soft glow)

### 7.4 Cards / Panels
- Background: white
- Radius: 32px (main), 16px (secondary)
- Padding: 20–24px
- Shadow: Elevation 2
- Avoid adding borders unless necessary

### 7.5 Chips / Tags (optional)
- Radius: pill
- Padding: 8–12 horizontally, 6–8 vertically
- Use Cloud Grey border or Sky Blue background (light)

---

## 8) Motion / Micro-interactions (lightweight)
Keep motion subtle and consistent:
- Tap feedback: scale 0.98 or slight opacity change
- Reward feedback (coins): small “pop” + fly-to-counter (later)
- Use short durations: 120–200ms
- Avoid complex spring animations unless they add clear game feel

---

## 9) Content & Tone (for kids)
- Use short sentences
- Prefer “You have $X left” over finance jargon
- Keep numeric info minimal on scan results:
  - show final price + delta vs estimate
  - hide estimated price in the scan result screen

---

## 10) Assets
Illustrations/backgrounds will be provided later.
- Use placeholders for now.
- Do not bake image sizes into layout; allow responsive scaling.

---

## 11) How to extend this system (important)
If you need a new component pattern:
1. Add a short spec here (purpose + states + size tokens).
2. Implement it by reusing existing base components.
3. Avoid one-off CSS in page files.


CartWar has 2 screen shells:

1) Card Shell (variant="card"):
Centered main white card with 16px side margin and top/bottom breathing room.
Use for low-content decision/step screens.

2) Bleed Shell (variant="bleed"):
Top spacing only; content area is full-bleed (left/right/bottom flush) for dense lists/grids.
Use for high-content scrolling screens.

### Additional surface color
- Soft Fill / Inner Surface: `--color-soft-fill` #EFEFEF
  - Use for stepper backgrounds, item tile fills, and small inner surfaces