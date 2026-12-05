# Bihta Cricket Academy – Website V2.0

Static HTML/CSS/JS site. No build step. Works on GitHub Pages.

## Deploy
Upload all files to the root of your GitHub Pages repository (replace the old files) and commit.

## IMPORTANT: replace the placeholder logo
`assets/logo.png` is a placeholder (monogram "BCA"). Overwrite it with your official Eagle Academy logo, keeping the name `logo.png` (square PNG, 512x512 recommended). It is used in the header, footer and admission section.
Also replace the favicons with versions made from your logo: `assets/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, and `assets/og-image.jpg` (1200x630, shown when the link is shared).

## Edit content
Open `script.js` and change the `CONFIG` block at the top:
- `whatsapp`: number that receives admission enquiries
- `social`: paste official Instagram, Facebook and YouTube URLs (blank = "coming soon", not linked)
- `programs`, `players`, `results`, `tournaments`: all sample placeholders, replace with real data
- `photos`: put your photos in `assets/img/` and update `src`
- `videos`: paste YouTube video IDs

The numbers on the scoreboard strip are set with `data-count` in `index.html`. The facilities and training text should be edited to match what the academy actually offers.

## Admission form
Validates all fields, creates a reference number and opens a prefilled WhatsApp message. No data is stored anywhere, and the page says so. Photos cannot be attached through WhatsApp links.

## Accessibility
Skip link, keyboard focus styles, labelled form errors, and `prefers-reduced-motion` support.
