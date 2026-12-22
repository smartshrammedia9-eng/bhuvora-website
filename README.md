# Bhuvora Group of Companies – Redesign copy

Independent redesign copy. The original site folder is left as it was.

Static multi-page website (HTML5, CSS3, vanilla JavaScript). No build step or server needed.

## Run
Open `index.html` in a browser, or serve the folder:
    python3 -m http.server 8000   # then visit http://localhost:8000

## Deploy
GitHub Pages deploys automatically from each push to `main` using `.github/workflows/pages.yml`. The live site is published at https://smartshrammedia9-eng.github.io/bhuvora-website/.

## Pages
index, about, products, bentonite, silica-sand, quartz, levigated-china-clay, industries, services, gallery, contact

## Folders
assets/css (style.css) · assets/js (main.js) · assets/fonts (Albert Sans, self-hosted) · assets/images (hero, about, products, industries) · assets/logo · assets/icons

## Brand colours (from the logo)
Yellow #F8B000 · Navy #003040 · supporting palette in assets/css/redesign.css

## Contact form
There is no server. The form validates in the browser, then opens the visitor's email app addressed to evolutionexim.ee@gmail.com. To store submissions, connect it to a form service (Formspree, Netlify Forms) or your own backend.

## Editing content
Page HTML is plain; edit text directly. Contact details appear in the header top bar, footer and contact.html.
