# Pratik Shukla — personal research portfolio

A dependency-free static GitHub Pages website. No npm, framework, API key, tracking or backend required.

## Publish
1. Sign in to GitHub. Create a public repository named `Pratik-Shukla-1.github.io` if that is your GitHub username and you do not already have that user-site repository. If it already exists, back it up before replacing anything. Alternatively use a new repository such as `portfolio`.
2. Extract the ZIP and upload **the files inside** the extracted folder (index.html, style.css, site.js, favicon.svg, .nojekyll, README.md). Commit to the `main` branch. If the upload UI hides `.nojekyll`, create that empty file directly in GitHub.
3. Open Settings → Pages → Build and deployment → Source: Deploy from a branch. Choose `main`, `/(root)`, Save.
4. GitHub will show the published URL in Settings → Pages. For a user site it is normally `https://pratik-shukla-1.github.io/`; for a project site it is normally `https://pratik-shukla-1.github.io/portfolio/`. These URLs are conditional, not currently deployed by this package.
5. Test on a phone and in a private window. Put the live URL in your résumé and LinkedIn Featured section. You can link directly to `#writing`, `#publications` or `#research`.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Preview locally
Open index.html directly, or run `python -m http.server 8000` from this folder and visit http://localhost:8000.

## Maintain
Edit index.html for content, style.css for design and site.js for navigation, search and theme. All content is HTML and remains visible without JavaScript (mobile nav can be reached via section links on the home page; enable JS for menu/search). No images are fetched from outside the site. The globe is a conceptual illustration, not an actual model result.

## Pre-publication checklist
- Confirm the current dates, employer titles and quantitative achievements are accurate and cleared for public release, especially NASA/Argonne results. The readership statistics are self-reported. Add the date of the analytics snapshot if available.
- Verify the ENSO DOI and all article, book, conference and award URLs in a private window. URLs were extracted from the supplied CV; only selected links were independently confirmed (DUNE DOI, DUNE code, DUNE arXiv, non-convexity article and GitHub Pages documentation).
- The M.S. conferral date is December 2024 per the uploaded transcript; no GPA is claimed. Atmospheric science coursework is clearly marked audited. Review other dates against your records.
- The scheduled 2027 AMS talk is listed as scheduled, not completed. Update it after the meeting.
- No private phone, street address, transcript, private Google Drive files, reference contact details or application materials are included. The site contains your professional email. Confirm you want it public.
- No downloadable CV is included because the supplied CV contains personal contact information and previously identified factual discrepancies. If desired, prepare a corrected public CV PDF with sensitive information removed, upload it as `cv.pdf` and add `<a href="cv.pdf">Download CV (PDF)</a>` to the hero links. The full experience and education are already available on the site.
- Add a real headshot and approved research figures only if you have permission. Optional: add confirmed Google Scholar and ORCID links. Do not add placeholders or unverified account URLs.

## Source notes
Content is based on the supplied academic CV, transcript details, and user-provided research and writing descriptions. The non-convexity article link replaces the erroneous duplicate cross-entropy URL in the CV. Conference Google Slides links are omitted until public sharing is verified. The design does not imply institutional endorsement.
