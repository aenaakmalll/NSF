# NSF Pakistan responsive website

## Files
- `index.html` — page content and section structure
- `styles.css` — colours, typography, layout and responsive breakpoints
- `script.js` — mobile menu, syllabus tab active state, year and demo form behaviour
- `assets/images/` — add your own logo, photographs, book covers and other graphics
- `assets/fonts/` — upload your Urdu font files here

## Upload your Urdu fonts
Put the font files inside `assets/fonts/` and name them exactly:
- `Jameel-Noori-Regular.woff2`
- `Jameel-Noori-Kasheeda.woff2`

The CSS already points to these paths. If your files are `.ttf` instead, change the `src` lines near the top of `styles.css`, for example:
`src: url("assets/fonts/Jameel-Noori-Regular.ttf") format("truetype");`

Use the regular font for Urdu body text and Kasheeda for headings. If you have only one font file, you can point both `@font-face` rules to that file.

## Image files to add
Place images in `assets/images/` using these filenames, or edit the matching `src` / CSS background paths:
- `nsf-logo.png` — header logo
- `hero-students.png` — transparent group image along the bottom of the hero
- `nsf-emblem.png` — emblem in the red about section
- `front-1.png` through `front-4.png` — circular front logos
- `fronts-background.jpg` — background behind the fronts
- `magazine-cover.jpg` — latest magazine cover
- `book-1.jpg` through `book-4.jpg` — book covers
- `article-1.jpg`, `article-2.jpg` — article thumbnails
- `contact-background.jpg` — contact section background

Missing image files will leave simple visual fallbacks or blank image areas; they do not stop the page from loading.

## Customising the website
1. Open `index.html` to edit headings, Urdu/English copy, links, phone number and email.
2. Open `styles.css` and edit the colour variables in `:root` to change the palette.
3. Adjust section spacing and font sizes in the responsive sections near the bottom of `styles.css`.
4. Replace every `href="#"` with the real page, PDF or article link.
5. The contact form is front-end only. Connect it to Formspree, your hosting provider's form handler, or your own backend before expecting submissions.

## Preview
Open `index.html` in a browser, or upload the whole folder to your hosting / static site provider. Keep the folder structure intact.
