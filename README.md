# Sivasankari A - portfolio

Static one-page portfolio: plain HTML, CSS and a little vanilla JavaScript. No framework, no build step, no external requests (system fonts, inline SVG icons).

Live: https://sivasankari2906.github.io/Portfoliowebsite/

## Layout
- `index.html` - all content: hero with proof strip, four project case studies, experience timeline, skills, about and education, contact
- `css/style.css` - dark-first theme with a light theme, fluid type, print stylesheet
- `js/main.js` - theme toggle (saved in localStorage), mobile menu, scroll progress and scroll-spy, reveal on scroll, screenshot switcher and lightbox. Content stays readable without JavaScript.
- `assets/img/` - project screenshots (JPEG, served as supplied)
- `assets/og.png` - 1200x630 social preview card
- `assets/Sivasankari_A_Resume.pdf` - the resume download (replace the file, keep the name)
- `404.html`, `robots.txt`
- `archive-2023/` - old 2023 practice pages, kept for reference

## Edit content
Edit the text in `index.html`. Each project is one `<article class="case">`; copy a block to add another (keep `width` and `height` on the image). Colours are the CSS variables at the top of `css/style.css`. Keep every URL relative (no leading slash) because the site is served from the sub-path `/Portfoliowebsite/`. The one exception is `404.html`, which uses `/Portfoliowebsite/...` because GitHub Pages serves it from any path.

## Preview locally
Run `python3 -m http.server 8765 --bind 127.0.0.1` in this folder and open http://127.0.0.1:8765/

## Deploy on GitHub Pages
Repository Settings, Pages, Source: Deploy from a branch, Branch: `main`, folder: `/ (root)`, Save.

Scheme data shown in Sarva: Indian Government Schemes Dataset by SmartDuke Technologies, CC BY 4.0, from myscheme.gov.in.
