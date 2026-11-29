---
name: 우리 아이 영상함
description: A closed, offline video shelf where a pre-reading child picks parent-approved videos by colour and picture.
colors:
  shelf: "#1d3a8a"
  plank: "#f4c24b"
  plank-edge: "#c98d1f"
  on-shelf: "#ffffff"
  ink: "#1c2340"
  ink-muted: "#4a5272"
  sheet: "#f3f5fb"
  line: "#d5dbec"
  danger: "#b3261e"
  cloth-tomato: "#d9482b"
  cloth-sunflower: "#f5b82e"
  cloth-leaf: "#3a8f4c"
  cloth-sky: "#6cc0ec"
  cloth-plum: "#8a4fb3"
  cloth-coral: "#ff9a8f"
typography:
  display:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.2
  headline:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "1.8rem"
    fontWeight: 400
  title:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  title-small:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Samsung One Korean, Noto Sans KR, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Samsung One Korean, Noto Sans KR, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
rounded:
  book: "3px 6px 6px 3px"
  face: "3px"
  chip: "8px"
  control: "10px"
  tile: "12px"
  card: "14px"
  round: "50%"
spacing:
  gutter: "20px"
  book-inset: "14px"
  shelf-row: "40px"
  band-gap: "18px"
  sheet-gap: "28px"
  card: "16px"
  control-gap: "12px"
components:
  book-cover:
    backgroundColor: "{colors.cloth-sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.book}"
  ledge:
    backgroundColor: "{colors.plank}"
    height: "37px"
  folder-band:
    backgroundColor: "{colors.cloth-sky}"
    textColor: "{colors.ink}"
    padding: "14px 20px"
    typography: "{typography.display}"
  button-round:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "76px"
  button-gear:
    textColor: "{colors.on-shelf}"
    rounded: "{rounded.round}"
    size: "52px"
  button-gear-holding:
    backgroundColor: "{colors.plank}"
    textColor: "{colors.ink}"
  button:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.shelf}"
    textColor: "{colors.on-shelf}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-danger-sure:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-shelf}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  symbol-tile:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    size: "52px"
  symbol-tile-selected:
    backgroundColor: "{colors.plank}"
  swatch:
    rounded: "{rounded.round}"
    size: "44px"
---

# Design System: 우리 아이 영상함

## Overview

**Creative North Star: "The Child's Own Bookshelf"**

The child's side is a painted bookshelf. Every folder and every video is a picture book standing face-out on a thick yellow plank against a deep cobalt wall. A folder is known by its bookcloth colour and one large drawn pictogram, never by its name. Picking a book lifts it off the shelf toward the child before the next screen opens. The density is low: two covers across a portrait phone, two-by-two on a portrait tablet, four across in landscape, with 40px between shelves.

The parent's side is a different material on purpose: a plain, cool, light operating sheet with standard rounded controls, the house font only on its title. It sits over the shelf and never borrows the shelf's colours except the cobalt for its primary action.

The world rejects the category default of a white feed of rounded thumbnail cards. There is no chrome on the child's side beyond one gear (top right) and, inside a folder, one big round back button.

**Key Characteristics:**
- Cobalt wall, yellow planks, books standing face-out.
- Six bookcloth colours carry folder identity; the folder band repeats the cloth so the child knows where she is.
- Drawn SVG pictograms, one stroke family, rounded caps and joins.
- One rounded Korean display face (Jua, self-hosted) for everything the child sees.
- Soft, downward shadows only; depth comes from books resting on planks.

## Colors

A saturated nursery palette on a deep painted wall: one cobalt ground, one plank yellow, six bookcloths, and a cool neutral sheet for the parent.

### Primary
- **Painted Cobalt** (shelf): the wall behind every shelf, the app background, the PWA theme and splash colour, and the parent sheet's primary button.

### Secondary
- **Plank Yellow** (plank): the shelf plank under every row, the gear's fill while it is held, the selected symbol tile, focus rings on the child's side and the empty-shelf pictogram.
- **Plank Shadow Ochre** (plank-edge): only the 7px front edge of the plank.

### Tertiary: the bookcloths
Six folder colours, chosen by the parent per folder, each with a fixed foreground (white or ink) set in the script's cloth map. They fill the cover, the spine (a darker, shaded mix of the same cloth with a light hinge line), the folder band and the parent's folder chip.
- **Tomato** (cloth-tomato), white pictogram.
- **Sunflower** (cloth-sunflower), ink pictogram.
- **Leaf** (cloth-leaf), white pictogram.
- **Sky** (cloth-sky), ink pictogram; the fallback cloth.
- **Plum** (cloth-plum), white pictogram.
- **Coral** (cloth-coral), ink pictogram.

### Neutral
- **White** (on-shelf): labels and gear on the wall, the round back button, parent cards, inputs and secondary buttons.
- **Night Ink** (ink): text on the parent sheet, foreground on light cloths and on white buttons.
- **Slate Ink** (ink-muted): explanatory text on the parent sheet.
- **Cool Sheet** (sheet): the parent screen's background.
- **Mist Line** (line): borders and dividers on the parent sheet, the placeholder thumbnail.
- **Brick Red** (danger): destructive buttons; filled only on the second, confirming press.

### Named Rules
**The Cloth Is the Name Rule.** A folder's identity is its cloth plus its pictogram. Wherever the folder appears (cover, band, parent chip) it carries the same cloth and foreground pair; never restyle a folder with any other colour.

**The Two Materials Rule.** Cobalt, plank and cloth belong to the child's shelf. The parent sheet stays cool and neutral, using cobalt only for its primary action.

## Typography

**Display Font:** Jua (self-hosted woff2, with Samsung One Korean, Noto Sans KR)
**Body Font:** Samsung One Korean (with Noto Sans KR, system-ui) on the parent sheet only

**Character:** Jua is round, soft and child-friendly, set at weight 400 only. The parent sheet uses the tablet's own Korean sans so its forms read as ordinary settings.

### Hierarchy
- **Display** (400, 2rem): the folder name in the band.
- **Headline** (400, 1.8rem): the parent sheet's title, the one place Jua appears on the sheet.
- **Title** (400, 1.25rem, 1.3): folder names under the covers on the plank.
- **Title small** (400, 1.05rem, 1.3): video titles under the covers.
- **Body** (400, 16px, 1.55, max 65ch): parent sheet text. The child's side is set at an 18px base.
- **Label** (600, 1rem): fieldset legends and status line on the parent sheet.

### Named Rules
**The Helper Text Rule.** Text on the child's side is a helper, not the way in: it sits small beneath the cover, Korean words never break mid-word (keep-all), and lines are balanced.

## Layout

Each screen is one padded view (16px top, 20px sides, 32px bottom) that respects every safe-area inset. The shelf is an auto-fill grid with zero column gap so each slot's plank segment joins into one continuous plank; empty filler slots complete the last row so every plank runs the full width. Columns are at least 160px below 600px and at least 260px from 600px up, which gives two-by-two in tablet portrait and four across in landscape. Each book has a 14px inset inside its slot; its plank bleeds back out by 14px on both sides and takes 14px back from below, so the plank's painted shadow sits in the row gap. Rows are 40px apart.

Folder covers are portrait (3:4) and video covers landscape (4:3), so a folder reads as a book and a video as its picture. Inside a folder, a full-bleed band in the folder's cloth runs to the screen edges, holding the 76px back button, the 52px pictogram and the folder name, 18px apart.

The player is a black full-screen layer with the round back button top left and no other controls. The parent sheet is a fixed overlay with a 760px column, 28px between sections; on narrow screens video rows wrap.

## Elevation & Depth

Depth is physical and soft: books rest on planks, planks cast a shadow onto the wall, and the band and round buttons float slightly above. All shadows fall straight down in black at low opacity; none are offset sideways or hard-edged. The parent sheet is flat, separated by 1px lines instead of shadow.

### Shadow Vocabulary
- **Book at rest** (`box-shadow: 0 4px 6px rgba(0,0,0,.35)`): every cover.
- **Book pulled** (`box-shadow: 0 22px 30px rgba(0,0,0,.55)`): the cover lifted on press.
- **Plank cast** (`linear-gradient(rgba(0,0,0,.45), transparent)`, a 14px band painted inside the plank's own box just below its 7px edge, not a box-shadow): under every plank. Because each segment paints its own shadow with no overflow, neighbouring segments butt with no overlap and the plank reads as one board.
- **Float** (`box-shadow: 0 6px 12px rgba(0,0,0,.3)` to `.35`): the folder band and the round back button.

### Named Rules
**The Pull-Off Rule.** The one motion of the child's side: on press, the book rises 14px, scales to 1.06 and tilts -2deg over .35s on the pull easing, and the next screen opens after 220ms. With reduced motion, the book stays put and the screen opens at once.

## Shapes

Covers are bound books: nearly square corners on the spine side, slightly rounder on the fore-edge (3px 6px 6px 3px), with a spine of about 13% width (max 30px). Folder covers add an inset frame: a 2px hairline in the cover's foreground at 28% opacity, 7px in from the edge. Everything the child presses that is not a book is a circle. The parent sheet uses gentle rounding that grows with the element: 8px chips, 10px controls, 12px symbol tiles, 14px cards. Pictograms are 24-unit SVGs with rounded caps and joins, stroke 2 (2.4 on covers), drawn at half the cover size.

## Components

### Book (cover, plank, label)
The signature component. A button with no chrome of its own: a cover in the folder cloth (spine plus face holding a pictogram or the video's cover picture, cropped to fill), a plank (one 37px box painting a 16px face, a 7px ochre edge and a 14px fading shadow), and the title in white beneath. Pressing pulls the book off the shelf (see Elevation).

### Folder Band
The full-bleed strip at the top of a folder, filled with that folder's cloth and foreground, holding the round back button, the pictogram and the folder name in Display.

### Round Button
- **Shape:** a 76px white circle with a 40px ink pictogram and a float shadow.
- **Active:** scales to .94.
- Used for every way back: the band's back button and the player's stop button.

### Gear (parent entry)
A 52px circle of white at 12% opacity with a white gear. Held for 2s, plank yellow fills it from the bottom up (2s linear) and the gear turns ink near the end, then the parent sheet opens. Releasing early empties it.

### Play Marker
A 140px circle of white at 92% opacity with a filled ink play triangle, shown centred only while the video is paused. It takes no taps; a tap anywhere on the video pauses or resumes.

### Buttons (parent sheet)
- **Shape:** gently curved (10px), at least 44px tall, 10px 16px padding, 1px mist line border.
- **Primary:** cobalt fill, white text.
- **Secondary:** white fill, ink text.
- **Danger:** white fill, brick-red text; the first press arms it (fills red, label asks for one more press) for 4s, the second press acts.

### Inputs / Fields
- **Style:** white, 1px mist line, 10px radius, 10px 12px padding, at least 44px tall; selects match.
- **Focus:** border and a 2px outline turn cobalt.

### Cards
White, 1px mist line, 14px radius, 16px padding, 14px internal gap. One card per folder: a header row (cloth chip, name field, add-video and delete buttons), then one row per video (80px 4:3 thumbnail, title field, move-to select, delete), divided by mist lines.

### Pickers (cloth swatch, symbol tile)
- **Swatch:** a 44px circle of the cloth with a 3px white ring and a mist outline; selected shows a 3px ink ring.
- **Symbol tile:** a 52px white tile with a 30px pictogram; selected fills plank yellow with a 2px ink border.
- **Focus:** a 3px cobalt outline.

## Do's and Don'ts

### Do:
- **Do** stand every child-facing choice on a plank as a face-out book, folders 3:4 and videos 4:3.
- **Do** carry a folder's cloth and foreground pair everywhere that folder appears, from the six cloths only.
- **Do** draw pictograms as 24-unit SVG strokes with round caps and joins, white or ink by cloth.
- **Do** make every way back a 76px white round button, and keep child targets at least that generous.
- **Do** use Jua at weight 400 for everything the child sees, and keep child text small beneath its picture.
- **Do** keep shadows soft and falling straight down; respect reduced motion by dropping the pull-off.
- **Do** keep the parent sheet cool and neutral, with 44px minimum controls and a two-press delete.

### Don't:
- **Don't** put white rounded thumbnail cards in a feed on the child's side.
- **Don't** add text-only controls, small controls or native video controls on the child's side.
- **Don't** add any child-side chrome beyond the gear and the round back button.
- **Don't** use plank, cloth or Jua body text on the parent sheet; its only Jua is the title.
