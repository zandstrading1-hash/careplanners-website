# CarePlanners website

A new website for CarePlanners (Shelby Township, MI), replacing the old Squarespace site at careplannersmi.com. It is plain HTML, CSS, and a small JavaScript file. There is no build step, so the folder deploys as-is to any static host.

**Live preview:** https://zandstrading1-hash.github.io/careplanners-website/

Every push to `main` redeploys the preview automatically (see `.github/workflows/pages.yml`). The preview copy is tagged `noindex` so it stays out of Google until the real site launches.

## Run it locally

From inside this folder:

```powershell
python -m http.server 8765
```

Then open http://localhost:8765. Internal links are relative, so the same files work at a domain root and under the GitHub Pages path. Open the site through a server rather than by double-clicking the HTML files, because folder links like `about/` need a server to load `index.html`.

## Pages

| URL | What's on it |
| --- | --- |
| `/` | Homepage: tagline, quick links, how it works, testimonials, Peek Series, call to action |
| `/services/` | Senior Housing, Business Consulting (with Community Resource), Peek Series, common questions |
| `/about/` | About Us and the team |
| `/contact/` | Consultation form, phone, email, office hours, office address, map |

The site was simplified from nine pages to four on 2026-12-19, at the client's request. Old Squarespace URLs (`/about-us`, `/contact-us`, `/what-to-expect`, `/pricing`, and so on) and the removed pages (`/senior-housing/`, `/faq/`, and so on) are redirected to the new pages by `_redirects`, so existing Google results and bookmarks keep working.

## Deploying

**Netlify (recommended).** Drag this folder onto app.netlify.com/drop, or connect a Git repo with no build command and `.` as the publish directory. `_redirects` works automatically. Point the careplannersmi.com domain at Netlify when ready.

**Cloudflare Pages** also reads `_redirects`. On other hosts (cPanel, GitHub Pages), set up equivalent redirects there.

The canonical URLs, sitemap, and Open Graph tags assume the site lives at `https://www.careplannersmi.com`. If the domain changes, find and replace that string across the files.

## The consultation form

The form on `/contact/` is controlled by the `data-endpoint` attribute on `<form id="consult-form">`:

- **Empty (current setting):** submitting opens the visitor's email app with a pre-filled message to consult@careplannersmi.com. This works anywhere, but the visitor still has to press Send.
- **On Netlify:** set `data-endpoint="/"`. Submissions then go to Netlify Forms (the form already has `data-netlify="true"` and a spam honeypot). Turn on email notifications under Site settings, then Forms.
- **Anywhere else:** create a free Formspree form and set `data-endpoint` to its URL, such as `https://formspree.io/f/xxxxxx`.

If a submission fails, the visitor sees an error message with the phone number and email.

## Editing content

Each page is a standalone `index.html`. The header and footer are repeated on every page, so to change the phone number, email, address, or office hours (Monday to Friday, 9 a.m. to 6 p.m., closed weekends), use find-and-replace across all `.html` files and `assets/js/site.js`. The JSON-LD business info in the `<head>` of `/index.html` and `/contact/index.html` also contains them.

Styles are in `assets/css/site.css`. The palette uses ivory `#fbf8f1`, warm charcoal `#292723` and gold `#ecc670`. Fonts are DM Serif Display (headings) and Source Sans 3 (text) from Google Fonts.

Interactive pieces live in `assets/js/site.js`: the header that turns solid on scroll, the mobile menu, the testimonial slider, fade-in on scroll (turned off for visitors who prefer reduced motion), and the contact form. Everything still reads correctly with JavaScript off.

## Images

The owner supplied the black and gold logo in `assets/img/careplanners.png`. All photos in `assets/img/photos/` are free stock photos from Unsplash, used under the Unsplash License (free for commercial use, no attribution required). They are placeholders until CarePlanners supplies its own photos. Each photo has `-sm.webp`, `-lg.webp`, and `-sm.jpg` versions, and full-width photos also have `-xl.webp`; to swap one, replace every size with the same names.

| File | Unsplash photo ID | Used on |
| --- | --- | --- |
| `hero-couple` | photo-1739932907333-e518dc4fb674 | Home hero |
| `hero-family` | photo-1741651366517-cf81c7de3868 | Home and About collages |
| `roses` | photo-1761839257513-a921710a4291 | Home and About collages |
| `sunset-balcony` | photo-1630974899165-3b9ce7ac5927 | Home testimonial slider |
| `camera` | photo-1594394489098-74ac04c0fc2e | Peek Series on Home and Services |
| `vineyard-bench` | photo-1554331292-735256644d5f | Closing "Let's talk" band |
| `residence` | photo-1612087509947-550775160771 | Services banner |
| `consultation` | photo-1631217875019-8cb2649c3478 | Services: Senior Housing collage |
| `garden-walk` | photo-1559234938-b60fff04894d | Services: Senior Housing collage |
| `advisor-meeting` | photo-1551836022-4c4c79ecde51 | Services: Business Consulting |
| `community` | photo-1764173039543-f9f197744e1b | About banner |
| `phone` | photo-1758876022836-70b89d3e6944 | Contact banner |
