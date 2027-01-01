---
name: Bar 48
description: The front door of a late-night rock bar in Batumi, read on a phone at 1 a.m.
colors:
  backbar-blue: "#2b439d"
  band-blue: "#0f1a41"
  backbar-blue-hover: "#3651b0"
  backbar-blue-ink: "#9cb5f8"
  sign-red: "#ff3a30"
  open-green: "#5fd38a"
  night-ground: "#0b0c10"
  night-raised: "#13151a"
  bone: "#edeef2"
  warm-grey: "#b4b7bf"
  ash: "#8a8e98"
  band-ink: "#b9c3de"
  photo-ground: "#050721"
  dock-ground: "#1c1f27"
  hairline: "rgba(237, 238, 242, 0.11)"
  hairline-strong: "rgba(237, 238, 242, 0.24)"
  on-blue: "#ffffff"
typography:
  display:
    fontFamily: "Fira Sans Extra Condensed, Noto Sans Georgian, Arial Narrow, sans-serif"
    fontSize: "clamp(6rem, 34vw, 18rem)"
    fontWeight: 800
    lineHeight: 0.76
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fira Sans Extra Condensed, Noto Sans Georgian, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Fira Sans Extra Condensed, Noto Sans Georgian, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
  price:
    fontFamily: "Fira Sans Extra Condensed, Noto Sans Georgian, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    letterSpacing: "0.02em"
    fontFeature: "tnum"
  label:
    fontFamily: "Fira Sans Extra Condensed, Noto Sans Georgian, Arial Narrow, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  button:
    fontFamily: "Golos Text, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Golos Text, Noto Sans Georgian, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  item-name:
    fontFamily: "Golos Text, Noto Sans Georgian, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.35
  small:
    fontFamily: "Golos Text, Noto Sans Georgian, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  thumb: "4px"
  button: "4px"
  photo: "6px"
  dock: "8px"
spacing:
  gutter-phone: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "48px"
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "56px"
  section-phone: "88px"
  section-desktop: "136px"
  max-width: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.night-ground}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#ffffff"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 20px"
    height: "48px"
  language-switch-active:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    height: "44px"
  nav-link:
    textColor: "{colors.warm-grey}"
    typography: "{typography.label}"
    padding: "0 12px"
    height: "44px"
  dock-primary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.night-ground}"
    height: "56px"
  dock-secondary:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.bone}"
    height: "56px"
---

# Design System: Bar 48

## Overview

**Creative North Star: "The Front Door at 1 A.M."**

Bar 48 is the conventional bar website done properly: a dark street-level page that answers three questions before anything else (is it open, where is it, what does a beer cost) and then reads like a printed bar menu. The ground is a warm near-black, the type is off-white, and the only accent is the blue of the bar's LED-lit backbar: the bar's own colours are black and blue (owner, 2026-11-22).

The system is photo-led and unboxed. Structure comes from scale and space, not from frames, cards or tints. Headings are tall, condensed and uppercase (Fira Sans Extra Condensed 800); reading text is a plain, generous grotesque (Golos Text) sized for a phone outdoors at night. Georgian runs through Noto Sans Georgian with its width axis pulled in so KA headings keep the same condensed silhouette as EN and RU.

Rejected by the user and absent from the build: a red rectangular "48" plate as the logo, neon glow, and the old template's sidebar and card grid.

**Key Characteristics:**
- Warm near-black ground, off-white type, one blue.
- Condensed uppercase display, plain grotesque body.
- No boxes: glasses stand on the page itself, photographs have 6px corners, buttons are near-square and quiet.
- Menu rows with dotted leaders and tabular prices.
- Live open/closed status (Asia/Tbilisi time) as the signature element.
- Photography supplies the colour; the UI supplies none.

## Colors

A night palette with a muted backbar blue for actions and one bright mark colour, Sign Red, taken from the red WELCOME LED sign at the bar door (owner asked for a bright accent, 2026-11-22). Band Blue (`band-blue`) underlies the one brand band (the beer deposit), where the backbar photograph shows through a navy scrim that fades into Night Ground. The blue never exceeds the photographs' own LED blue in chroma (OKLCH C about 0.15); no large flat field of saturated blue (owner: the bright blue was eye-searing, 2026-11-22).

### Primary
- **Backbar Blue** (`backbar-blue`): text selection only. In the interface blue belongs to the photographs and the deposit band.
- **Backbar Blue Ink** (`backbar-blue-ink`): the same blue tuned for text on the dark ground (about 9.7:1). Used for icons beside the menu group links. Never used as a fill.

### Secondary
- **Sign Red** (`sign-red`): the bright mark. Only as text or a thin line, never a fill: the "48" in every wordmark (header, hero, footer), the deposit prices, the motto in the bar statement, the drawn underline of the address, and the 404 numeral. 5.4:1 on the ground, 4.9:1 on Band Blue, so it stays at large or bold sizes.

### Tertiary
- **Open Green** (`open-green`): only the status dot when the bar is open, with a soft 4px ring of itself at 18% opacity. It is a signal, not a palette colour.

### Neutral
- **Night Ground** (`night-ground`): page and header. The base of everything.
- **Night Raised** (`night-raised`): the one tonal step up, for image placeholders, menu doors, the map frame and the secondary dock cells.
- **Bone** (`bone`): primary text, headings, prices, focus outline, and the active language.
- **Warm Grey** (`warm-grey`): secondary text: taglines, descriptions, nav links at rest, footer.
- **Ash** (`ash`): tertiary text: field labels, separators, fine print, and the closed-status dot.
- **Hairline** (`hairline`) and **Hairline Strong** (`hairline-strong`): bone at 12% and 26%. Hairline tops the footer; Hairline Strong outlines buttons, chips, the deal box and the dotted price leaders.

### Named Rules
**The Light Acts, Red Marks Rule.** The primary action is Bone, like a lit sign in the dark. Sign Red marks the "48", the deal prices, the motto and the current item. Red is never a fill, a button or a background.

**The Photographs Bring the Colour Rule.** The blue LED light in the bar's photos is the only other colour on the page. Do not echo it into the interface as a tint, gradient or glow.

## Typography

**Display Font:** Fira Sans Extra Condensed 600/800 (with Noto Sans Georgian, Arial Narrow)
**Body Font:** Golos Text 400–700 (with Noto Sans Georgian, system-ui)
**Georgian:** Noto Sans Georgian 400–800 with a width axis (62.5%–100%); all fonts self-hosted, latin, cyrillic and georgian subsets.

**Character:** A tall, tight, uppercase sign-board voice over a plain, sturdy reading face. The display face shouts the name and the sections; the body face never tries to be interesting.

### Hierarchy
- **Display** (800, clamp 4rem–6rem on phones, clamp 5rem–7.5rem from 900px, line-height 0.86, uppercase): the hero H1 "BAR 48" and menu page titles (clamp 3.5rem–6rem, line-height 0.9).
- **Headline** (800, clamp 2.25rem–3.5rem, line-height 1, uppercase): section and menu-category headings.
- **Title** (800, 1.75–2rem, uppercase): menu door labels and the deal figures.
- **Price** (800, 1.25rem, tabular figures): menu prices, always on a dotted leader.
- **Label** (600, 1.0625rem, 0.06em tracking, uppercase): buttons use the same face at 800 and 1.125rem (1.25rem for the hero primary). Field labels are 0.9375rem at 0.08em in Ash.
- **Body** (400, 1.0625rem, line-height 1.6): running text; the About paragraph steps up to 1.1875rem with a 34em measure.
- **Item name** (Golos 600, 1.0625rem, line-height 1.35, sentence case): dish and drink names. Names stay in the body face so long menus remain readable.
- **Small** (400, 0.9375rem, line-height 1.5): item descriptions, footer, status text.

### Named Rules
**The Condensed Georgian Rule.** Under `lang="ka"`, display headings switch to `font-stretch: 75%` with no letter-spacing, so Georgian keeps the condensed sign-board shape. Never fall back to a wide Georgian face for headings.

**The Tabular Price Rule.** Every price and deal figure uses `font-variant-numeric: tabular-nums` so columns of prices align.

## Layout
A centred column capped at 1320px, gutters 16px (phone), 24px (600px), 48px (1024px). Sections are separated by space (88px on phones, 136-168px on desktop), not by lines.

Home: the backbar photograph fills the first screen, with the wordmark at up to 18rem, the live status, hours, address and Get Directions at its foot. Then the menu, with full-width display links in place of a Menu heading: All drinks, four large glasses and four drinks; All food, then four dishes (owner, 2027-01-01: a hungry or thirsty guest must find them at once), the deposit band with figures up to 19rem, the motto up to 15rem with two rows of photographs, and Find us as the close with the map.

Menu pages open with a very large title and a plain list of section links that wraps. There is no sticky section bar, carousel or sideways scrolling anywhere (owner, 2027-01-01: it felt like an extra element). Menu rows go two columns from 960px. Photos are a masonry of 2 to 5 columns, kept narrow because the originals are about 230px wide.

Get Directions is always one tap away: in the hero, in the header from 1000px, in the floating dock on phones, and in Find us. Touch targets are at least 44px.

## Elevation & Depth
Flat, with one exception: the floating mobile dock carries a soft black drop shadow so it separates from the content passing under it. The only gradients are Night Ground scrims over the hero photograph.

### Named Rules
**The No-Glow Rule.** No blur shadows, no neon glow, no coloured halos. The open-status ring (a 4px spread of Open Green at 18%) is the single exception and stays a crisp ring, not a blur.

**The Scrim-Only Gradient Rule.** Gradients exist only as dark scrims laid over photographs, in the ground colour. Never as backgrounds, buttons or text fills.

## Shapes
Nearly square: photographs and the map 6px, thumbnails and buttons 4px, the dock 8px. Pizzas are cropped to circles. Drinks have no shape at all: `mix-blend-mode: lighten` drops the black ground of the photograph so the glass stands on the page. New drink photos must therefore be shot or generated on near-black.

## Components

### Buttons
Golos 600, sentence case, 4px corners, 52px tall (60px for the hero). The owner rejected blue pills as cheap (2027-01-01).
- **Primary:** Bone fill with Night Ground text, white on hover. The only bright surface in view: Get Directions, and Join Telegram in the deposit band.
- **Outline:** transparent with a Hairline Strong border, for Call, Telegram and the header's Get Directions.
- **Onward link:** All photos, and the link between the two menus. No box: larger text, an arrow and a hairline that turns Sign Red on hover.
Focus is a 2px Bone outline offset 3px.

### Section links
Plain underlined Golos 500 links in a wrapping row under the page title, 44px tall; the underline turns Sign Red on hover.

### Language Switch
Three 44px text buttons (EN, ქა, РУС); the active one is Bone with a short Sign Red underline, like the navigation.

### Navigation
Golos 500 in Warm Grey, 44px targets; the current page is Bone with a 2px Sign Red underline. On the home page the header is transparent over the photograph and turns Night Ground once the page scrolls.

### Wordmark
The brand is set in type: "BAR 48" in the display face at 800, uppercase, with "48" in Sign Red. There is no logo image and no plate behind the number.

### Open/Closed Status (signature)
A dot plus text, computed live from Asia/Tbilisi time and repeated in the header (short form), over the hero photo, and in the Visit section. Closed: Ash dot, Warm Grey text. Open: Open Green dot with its 4px ring, Bone text.

### Menu Row (signature)
A 124px image (88px on phones), then name, dotted leader and price in the display face at 1.5rem, and the description below. Rows are separated by space. Items without a photo keep the text column aligned.

### Large Glass
Home only: four 3:4 drink photographs on the page ground, each with name, price and description below. Assets in `images/rail/` (720x960).

### Mobile Dock
A floating bar, 12px from the screen edges: Directions in Bone, a handset for Call, TG for Telegram. Appears once the hero action leaves the screen.

### Motion
On load the hero photograph brightens and settles while the wordmark rises. On scroll the photograph recedes and the two photo rows slide past each other (CSS scroll timelines; static where unsupported). Pages cross-fade with view transitions. All of it is off under reduced motion.

### Photo viewer
The Photos page and the two photo rows on the home page (owner, 2027-01-01: drink and food photos are not clickable). Every photo opens over the whole screen (`assets/js/viewer.js`, a native dialog), growing out of its thumbnail and returning to it. Near-black ground, square-cornered 48px icon buttons, a counter. Touch: swipe to browse, swipe up or down to close, pinch or double-tap to zoom. Mouse: click or wheel to zoom. Small originals are enlarged at most 2.2 times.

### Telegram
Telegram stands next to Get Directions everywhere (owner, 2027-01-01: a very important button): outlined in the hero, the header (760px and up) and the Visit section, and by name in the phone dock. The paper plane belongs to Telegram only; directions use a map pin.

## Do's and Don'ts

### Do:
- **Do** set the wordmark as text: "BAR 48" in the display face, with only "48" in Sign Red.
- **Do** keep one Bone button per view and everything else quiet. Keep Sign Red to marks and figures.
- **Do** let drinks stand on the page without a box, and separate things with space before reaching for a line.
- **Do** put prices on dotted leaders in tabular figures, in Bone.
- **Do** keep touch targets at 44px or more and primary actions at 52–56px.
- **Do** switch Georgian headings to the condensed width (`font-stretch: 75%`).
- **Do** let the real bar photography carry the colour, with a ground-colour scrim where text sits on it.

### Don't:
- **Don't** put the "48" on a red rectangle or plate. The user rejected it.
- **Don't** add glows, neon effects, coloured halos or decorative shadows.
- **Don't** use gradients other than dark scrims over photographs.
- **Don't** add a third accent colour or use Sign Red as a fill; Open Green is only the open-status dot.
- **Don't** add carousels, sticky section bars or sideways scrolling, and don't put content in framed cards.
- **Don't** colour prices or headings blue.
