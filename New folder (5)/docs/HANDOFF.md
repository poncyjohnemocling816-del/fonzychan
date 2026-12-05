# Handoff / Package Contents

## Website
The root folder contains the editable website files: `index.html`, `styles.css`, and
`script.js`.

## Artwork and video
Hero artwork is organized under `assets/img/heroes/`. The supplied trailer is under
`assets/video/`.

## Alternate and source builds
The self-contained HTML file is preserved under `source/standalone/`. The original
v3 archive is preserved under `source/original-v3-archive/` for reference.

## Important path note
The current `index.html` and `script.js` refer to hero images by root-level filenames
(e.g. `zenaro.jpg`). For a zero-edit local launch, place copies of all six hero JPGs
beside `index.html`, or update image paths in `script.js` to
`assets/img/heroes/<hero>.jpg`.
