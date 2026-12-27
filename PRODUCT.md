# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML/CSS/JS in a single `index.html`, plus `sw.js` and `manifest.json`. Served from GitHub Pages (this repository), installed to the home screen as a PWA. No build step, no framework, no external requests at runtime.

## Users

- Primary: one young child (3–5 years old) who cannot read yet. Uses a Samsung Galaxy Tab alone, held in either orientation, to watch learning videos.
- Secondary: the parent, who chooses which videos exist and how they are grouped. Visits the parent screen occasionally to add, sort and delete videos.

## Product Purpose

Let the child watch only parent-approved videos, and pick them herself without help. The previous attempt (pinning the Galaxy Gallery app) was too hard for the child to use. Success: the child finds and starts the video she wants by tapping pictures, and cannot get anywhere else.

## Positioning

A closed, offline video shelf that the parent fills from the tablet's own files. Nothing streams, nothing is recommended, nothing autoplays next.

## Operating Context

- The app runs as an installed home-screen web app, held in place with Galaxy screen pinning (앱 고정).
- Videos are the parent's own files from the tablet gallery, copied into the browser's IndexedDB on this device. They never leave the device.
- Categories the parent will use: 언어(한글·영어), 동요·율동, 숫자·과학·자연, 동화·이야기.

## Capabilities and Constraints

- Parent creates folders (categories) and puts videos in them; the child opens a folder, sees each video's picture and title, and taps to play.
- The child cannot read: folders and videos must be recognisable by colour and picture alone. Titles are a helper, not the way in.
- Must keep: parent screen opens only after a 2-second long press on the settings button and a correct multiplication answer; works fully offline after first install; when a video ends the app returns to the list (no autoplay of the next one); works in both landscape and portrait.
- No links or controls that lead out of the app.
- Video storage is per device and is lost if the browser's site data is cleared.

## Evidence on Hand

None. No real video titles, thumbnails or folder names have been provided; any shown in design work are placeholders and must be labelled as such.

## Product Principles

- The child is never stuck: every screen has one obvious way back, and nothing on the child's side can strand her.
- Pictures first: anything the child must choose is recognisable without reading.
- The parent decides everything that exists; the child only chooses among it.
- Nothing leaves the device and nothing needs the internet after install.

## Accessibility & Inclusion

Pre-reading child with small hands and imprecise taps: very large touch targets, generous spacing, no small or double-tap controls on the child side, no reliance on text.
