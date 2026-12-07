# Portfolio — Marek Wietecki

Personal design/UX portfolio, live at [marekwietecki.pl](https://marekwietecki.pl). A static multi-page site with no build step and no framework: homepage, offer, about, CV, creative work, project case studies and a privacy policy. Polish is the primary language, English is applied on the client.

## Tech stack

- Plain HTML5, CSS3 and vanilla JavaScript, no bundler or package manager
- `js/translations.js`: Polish and English strings applied through `data-i18n` attributes
- Dark (default) and light theme, built on CSS custom properties in `css/style.css`
- Google Fonts, Font Awesome and Lightbox2 (with jQuery) loaded from CDNs
- Consultation form on the offer page, sent through Formspree
- Google Analytics (GA4) and Google Ads with Consent Mode: storage stays denied until the visitor accepts the cookie banner. Microsoft Clarity is present in the code but commented out.

## Structure

```
.
├── index.html                  # Homepage
├── oferta.html                 # Offer and consultation form
├── o-mnie.html                 # About
├── cv.html                     # CV, printable to PDF from the browser
├── creative.html               # Creative playground: branding, graphics, motion
├── polityka-prywatnosci.html   # Privacy policy
├── 404.html                    # Custom error page
├── playground.html             # Redirect from the old address to creative.html
├── projects/                   # Case studies and the brand book page
├── css/                        # style.css (shared), projects.css, bookshelf.css
├── js/                         # Shared scripts
├── assets/                     # Images, video, PDFs, brand files, certificates
├── sitemap.xml
└── robots.txt
```

## Visitor settings

Language, theme and audience path (business or recruiter) are kept in `localStorage`. A link can preset them, which is useful when sending the site to someone:

```
https://marekwietecki.pl/?audience=recruiter&language=en
```

## Editing notes

- Text exists in two places: the Polish fallback in the HTML and the `pl` / `en` entries in `js/translations.js`. Change both.
- A new page needs an entry in `sitemap.xml`.
- A new book on the About page is one entry in the `BOOKS` array in `js/bookshelf.js` plus a cover image.

## Running locally

Any static HTTP server works, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

Netlify deploys the `main` branch automatically on push.
