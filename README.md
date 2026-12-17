# Sivasankari A - portfolio

Static one-page portfolio: plain HTML, CSS and a little vanilla JS. No build step, no external requests.

## Layout
- `index.html` - all content (sections: Home, About, Experience, Projects, Skills, Education, Contact)
- `css/style.css` - styles, light/dark themes, print stylesheet
- `js/main.js` - theme toggle (saved in localStorage), mobile menu, scroll highlighting. The site works without JS.
- `assets/Sivasankari_A_Resume.pdf` - the resume download (replace the file, keep the name)
- `archive-2023/` - old 2023 practice pages, kept for reference

## Edit content
Edit the text in `index.html`. Each experience or project is one `<article>` block; copy a block to add another. Colours are the CSS variables at the top of `css/style.css` (accent `#1F3A5F`). Keep every URL relative (no leading slash) because the site is served from a sub-path.

## Preview locally
`python3 -m http.server 8765 --bind 127.0.0.1`, then open http://127.0.0.1:8765/

## Deploy on GitHub Pages
Repository Settings, Pages, Source: Deploy from a branch, Branch: `main`, folder: `/ (root)`, Save. The site appears at https://sivasankari2906.github.io/Portfoliowebsite/
