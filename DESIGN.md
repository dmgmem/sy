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
  ink-placeholder: "#5d6585"
  danger-line: "#efc3bf"
  scrim: "rgba(10, 16, 40, .85)"
  screen-black: "#000000"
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
  body-shelf:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "18px"
    fontWeight: 400
  search:
    fontFamily: "Jua, Samsung One Korean, Noto Sans KR, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
  title-sheet:
    fontFamily: "Samsung One Korean, Noto Sans KR, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
  label-small:
    fontFamily: "Samsung One Korean, Noto Sans KR, system-ui, sans-serif"
    fontSize: ".95rem"
    fontWeight: 600
rounded:
  book: "3px 6px 6px 3px"
  face: "3px"
  chip: "8px"
  control: "10px"
  tile: "12px"
  card: "14px"
  round: "50%"
  pill: "999px"
  thumb: "6px"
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
  search-field:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "52px"
    typography: "{typography.search}"
  audio-screen:
    backgroundColor: "{colors.cloth-sky}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  mode-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "112px"
    typography: "{typography.label-small}"
  mode-button-pressed:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
  dialog:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
    width: "900px"
  status-bar:
    backgroundColor: "{colors.plank}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
    typography: "{typography.label}"
  folder-chip:
    backgroundColor: "{colors.cloth-sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    size: "44px"
  button-toggle:
    backgroundColor: "{colors.on-shelf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
    height: "44px"
---

# Design System: 우리 아이 영상함

## Overview

**Creative North Star: "The Child's Own Bookshelf"**

The child's side is a painted bookshelf. Every folder and every video is a picture book standing face-out on a thick yellow plank against a deep cobalt wall. A folder is known by its bookcloth colour and one large drawn pictogram, never by its name. Picking a book lifts it off the shelf toward the child before the next screen opens. The density is low: on the home shelf the covers grow as large as the screen allows while every folder still fits on one screen; inside a folder, two covers across a portrait phone, two-by-two on a portrait tablet, four across in landscape, with 40px between shelves.

The parent's side is a different material on purpose: a plain, cool, light operating sheet with standard rounded controls, the house font only on its title. It sits over the shelf and never borrows the shelf's colours except the cobalt for its primary action.

The world rejects the category default of a white feed of rounded thumbnail cards. There is no chrome on the child's side beyond one white search pill and the gear (top of the home shelf), one big round back button inside a folder and in the player, and, on the music screen only, two round order buttons.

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
- **Danger Line** (danger-line): the pale brick border of an unarmed danger button.
- **Placeholder Ink** (ink-placeholder): placeholder text, in the home search pill and the parent sheet's fields alike.
- **Night Scrim** (scrim): the 85% night-ink veil behind the parent cover picker.
- **Screen Black** (screen-black): the player's ground behind a video, and the cover picker's video well.

### Named Rules
**The Cloth Is the Name Rule.** A folder's identity is its cloth plus its pictogram. Wherever the folder appears (cover, band, parent chip) it carries the same cloth and foreground pair; never restyle a folder with any other colour.

**The Two Materials Rule.** Cobalt, plank and cloth belong to the child's shelf. The parent sheet stays cool and neutral, using cobalt only for its primary action and plank only to mark what is selected or what just happened (the selected symbol tile, the status bar). Cloth appears on the sheet only as a folder's own chip.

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
- **Label** (600, 1rem): fieldset legends, the status bar and the folder toggle on the parent sheet.
- **Shelf base** (Jua 400, 18px): the child side's root size; the empty-shelf message sits at 1.5rem of it.
- **Search** (Jua 400, 1.15rem): the text typed into the home search pill.
- **Sheet title** (700, 1.1rem): folder-card and cover-picker headings on the parent sheet.
- **Label small** (600, .95rem): the word under each music order button, in the sheet font so it reads as a caption, not a title.
- **Music title** reuses Headline (Jua 400, 1.8rem) for the song name on the music screen.

### Pictogram sizes (documented exceptions)
Pictograms are SVGs sized with `font-size` (1em boxes), so their sizes appear as font sizes but are not type. Each belongs to one component and is not a ramp step: 24px (search glass), 26px (gear, folder chip), 30px (symbol tile), 40px (round button), 44px (music order button), 52px (band pictogram), 72px (play marker), 96px (empty shelf), and min(40vw, 40vh) for the music note (28vh on short screens). New pictograms take the size of the component they sit in; do not add them to the type ramp.

### Named Rules
**The Helper Text Rule.** Text on the child's side is a helper, not the way in: it sits small beneath the cover, Korean words never break mid-word (keep-all), and lines are balanced.

## Layout

Each screen is one padded view (16px top, 20px sides, 32px bottom) that respects every safe-area inset. The shelf is an auto-fill grid with zero column gap so each slot's plank segment joins into one continuous plank; empty filler slots complete the last row so every plank runs the full width. Columns are at least 160px below 600px and at least 260px from 600px up, which gives two-by-two in tablet portrait and four across in landscape. Each book has a 14px inset inside its slot; its plank bleeds back out by 14px on both sides and takes 14px back from below, so the plank's painted shadow sits in the row gap. Rows are 40px apart.

The home shelf of folders fits itself to the screen: the script tries every column count, picks the one that gives the largest 3:4 cover with every folder visible, and sets `--cols` and `--coverW` on the grid. Covers never shrink below 110px wide; past that the page scrolls instead. The top row holds the search pill (flexible, max 520px) and the gear, 16px apart, at least 56px tall. Search results replace the folder row with video books from every folder on the same shelf.

Folder covers are portrait (3:4) and video covers landscape (4:3), so a folder reads as a book and a video as its picture. Inside a folder, a full-bleed band in the folder's cloth runs to the screen edges, holding the 76px back button, the 52px pictogram and the folder name, 18px apart.

The player is a black full-screen layer with the round back button top left and no other controls. For music (no picture), the folder's cloth fills the screen instead, with a large note and the song title centred 24px apart, and the two order buttons centred 24px above the bottom safe area, 24px apart. The parent sheet is a fixed overlay with a 760px column, 28px between sections; on narrow screens video rows wrap. Its status bar sticks to the top of the sheet while the parent scrolls. The cover picker is a dialog above the sheet: a white box up to 900px wide on the night scrim, 16px from every safe edge.

## Elevation & Depth

Depth is physical and soft: books rest on planks, planks cast a shadow onto the wall, and the band and round buttons float slightly above. All shadows fall straight down in black at low opacity; none are offset sideways or hard-edged. The parent sheet is flat, separated by 1px lines instead of shadow, except for the sticky status bar.

### Shadow Vocabulary
- **Book at rest** (`box-shadow: 0 4px 6px rgba(0,0,0,.35)`): every cover.
- **Book pulled** (`box-shadow: 0 22px 30px rgba(0,0,0,.55)`): the cover lifted on press.
- **Plank cast** (`linear-gradient(rgba(0,0,0,.45), transparent)`, a 14px band painted inside the plank's own box just below its 7px edge, not a box-shadow): under every plank. Because each segment paints its own shadow with no overflow, neighbouring segments butt with no overlap and the plank reads as one board.
- **Float** (`box-shadow: 0 6px 12px rgba(0,0,0,.3)` to `.35`): the folder band, the round back button and the pressed music order button.
- **Status lift** (`box-shadow: 0 4px 10px rgba(0,0,0,.18)`): the sticky status bar, the one shadow on the parent sheet, so it reads as resting above the scrolling cards.

### Named Rules
**The Pull-Off Rule.** The one motion of the child's side: on press, the book rises 14px, scales to 1.06 and tilts -2deg over .35s on the pull easing, and the next screen opens after 220ms. With reduced motion, the book stays put and the screen opens at once.

## Shapes

Covers are bound books: nearly square corners on the spine side, slightly rounder on the fore-edge (3px 6px 6px 3px), with a spine of about 13% width (max 30px). Folder covers add an inset frame: a 2px hairline in the cover's foreground at 28% opacity, 7px in from the edge; a photo the parent picks fills that frame in place of the pictogram. Everything the child presses that is not a book is a circle; the one field she can type in, the search, is a full pill (999px). The parent sheet uses gentle rounding that grows with the element: 8px chips, 10px controls, 12px symbol tiles, 14px cards and dialogs. Video thumbnails in the sheet take 6px; the cover picker's video well takes 8px. Pictograms are 24-unit SVGs with rounded caps and joins, stroke 2 (2.4 on covers), drawn at half the cover size.

## Components

### Book (cover, plank, label)
The signature component. A button with no chrome of its own: a cover in the folder cloth (spine plus face holding a pictogram or the video's cover picture, cropped to fill), a plank (one 37px box painting a 16px face, a 7px ochre edge and a 14px fading shadow), and the title in white beneath. Pressing pulls the book off the shelf (see Elevation). It opens only on a quick press that stays put: moving over 8px or holding over 0.7s counts as a drag attempt and does nothing.

### Search Field
A white pill (999px) at least 52px tall with 18px side padding, a 24px search glass and the input in Search type, ink on white with placeholder ink. It is the only text entry on the child's side. Focus draws the 4px plank ring around the whole pill, not the input. Results appear as video books on the shelf; no match shows the empty message.

### Folder Band
The full-bleed strip at the top of a folder, filled with that folder's cloth and foreground, holding the round back button, the pictogram and the folder name in Display.

### Round Button
- **Shape:** a 76px white circle with a 40px ink pictogram and a float shadow.
- **Active:** scales to .94.
- Used for every way back: the band's back button and the player's stop button.
- The player's stop button shows only while playback is paused; a tap on the picture pauses and brings it up. The system back gesture always works.

### Gear (parent entry)
A 52px circle of white at 12% opacity with a white gear. Held for 2s, plank yellow fills it from the bottom up (2s linear) and the gear turns ink near the end, then the parent check opens. Releasing early empties it.

### Parent Check
A white box at the top of a dimmed screen (the cover picker's box, max 420px) with a new multiplication each time (6–9 × 3–9), one number field, 확인 and 취소. The right answer opens the parent sheet; a wrong one brings a new problem.

### Lock Screen (time or count limit)
When the chosen time runs out the player closes at once; with a count, the last video plays to its end first. Then the shelf blue covers everything: a large plank-yellow moon, "오늘은 여기까지!" in Headline, and a Gear in the top right corner. Only the 2s hold and the Parent Check open it; the end time or the videos left are stored, so restarting the app keeps it locked. The parent sheet turns the limit on (which also unlocks and asks again) or off.

### Limit Picker (screen on)
With the limit on and nothing chosen yet (first time, or after the parent unlocks with 켜기), the shelf blue covers everything with two rows of four white cards. Time: a pie filled plank yellow by a quarter, half, three quarters or whole, over "15분 / 30분 / 45분 / 60분". Count: one, two, three or five little plank-yellow books over "1개 / 2개 / 3개 / 5개". One tap picks either a time or a count and shows the shelf. A video or song counts once it has played 30 seconds or ended; watching it again counts again. Turning the screen off and on keeps the time or count left; a lock that already ran out stays a lock.

### Music Screen
When a track has no picture, the player shows the folder's cloth full-screen with its foreground: a large note (stroke 1.8) and the title in Headline beneath it, centred. It takes no taps of its own; the shield still pauses and resumes.

### Music Order Buttons
Two 112px circles at the foot of the music screen, a 44px pictogram (repeat, shuffle) over a Label small word. Unpressed: white at 40% with ink. Pressed (`aria-pressed="true"`): solid white with the float shadow. They sit above the shield so they stay tappable.

### Play Marker
A 140px circle of white at 92% opacity with a filled ink play triangle, shown centred only while the video is paused. It takes no taps; a tap anywhere on the video pauses or resumes.

### Buttons (parent sheet)
- **Shape:** gently curved (10px), at least 44px tall, 10px 16px padding, 1px mist line border.
- **Primary:** cobalt fill, white text.
- **Secondary:** white fill, ink text.
- **Danger:** white fill, brick-red text, danger-line border; the first press arms it (fills red, label asks for one more press) for 4s, the second press acts.

### Inputs / Fields
- **Style:** white, 1px mist line, 10px radius, 10px 12px padding, at least 44px tall; selects match.
- **Focus:** border and a 2px outline turn cobalt.

### Cards
White, 1px mist line, 14px radius, 16px padding, 14px internal gap. One card per folder: a header row (cloth chip, name field, add-video, covers-from-a-photo-folder (사진 폴더로 표지 넣기), folder cover (폴더 표지 사진, 그림으로 되돌리기) and delete buttons), then one row per video (80px 4:3 thumbnail and title field; below them move-to select, cover buttons (장면 고르기 or 표지 찾기, 사진으로 표지) and delete), divided by mist lines.

### Folder Chip and Toggle
The card header's chip is a 44px, 8px-radius square in the folder's cloth with its 26px pictogram; it is a button that opens and closes that folder's video list. Beside the name field, a secondary button in Label weight does the same and carries `aria-expanded`.

### Status Bar
A plank-yellow bar with ink Label text, 10px radius, 12px 14px padding and the status lift shadow, stuck to the top of the parent sheet and hidden when empty. It reports what just happened (saved, moved, deleted, saving progress).

### Cover Picker (dialog)
A parent-only dialog above the sheet on the night scrim: a white 14px-radius box, 16px padding, 12px gap, holding a Sheet title heading, the video with native controls on screen black (8px radius, max 60vh), a status line, and primary and secondary buttons.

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
- **Don't** add any child-side chrome beyond the search pill, the gear, the round back button and, on the music screen, the two order buttons.
- **Don't** use plank, cloth or Jua body text on the parent sheet; its only Jua is the title.
