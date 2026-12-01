# CarePlanners website

A new website for CarePlanners (Shelby Township and Rochester Hills, MI), replacing the old Squarespace site at careplannersmi.com. It is plain HTML, CSS, and a small JavaScript file. There is no build step, so the folder deploys as-is to any static host.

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
| `/` | Homepage: tagline, intro, services, process, testimonial, Peek Series, call to action |
| `/senior-housing/` | Senior Housing Services and What to Expect (consultation, tours, placement) |
| `/business-consulting/` | Business Consulting and Community Resource |
| `/peek-series/` | Peek Series virtual tours, Pricing, and Videos |
| `/about/` | About Us and the team |
| `/reviews/` | Testimonials |
| `/faq/` | Frequently asked questions |
| `/resources/` | Current partner operations |
| `/contact/` | Consultation form, phone, email, both offices, map |

Old Squarespace URLs (`/about-us`, `/contact-us`, `/what-to-expect`, `/pricing`, and so on) are redirected to the new pages by `_redirects`, so existing Google results and bookmarks keep working.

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

Styles are in `assets/css/site.css`. Brand colors come from the logo: navy `#365671` and seafoam `#98d3d1`. Fonts are Source Serif 4 (headings) and Source Sans 3 (text) from Google Fonts.

## Images

The logo comes from the old CarePlanners site. All photos in `assets/img/photos/` are free stock photos from Unsplash, used under the Unsplash License (free for commercial use, no attribution required). They are placeholders until CarePlanners supplies its own photos. Each photo has `-lg.webp`, `-sm.webp`, and `-sm.jpg` versions; to swap one, replace all three files with the same names.

| File | Unsplash photo ID | Used on |
| --- | --- | --- |
| `hero` | photo-1575267685965-20e1354939e7 | Home hero |
| `residence` | photo-1612087509947-550775160771 | Home card, Senior Housing banner |
| `advisor-meeting` | photo-1551836022-4c4c79ecde51 | Home card, Business Consulting banner |
| `team-meeting` | photo-1622675363311-3e1904dc1885 | Home card, Community Resource |
| `consultation` | photo-1631217875019-8cb2649c3478 | Home "What to expect" |
| `camera` | photo-1594394489098-74ac04c0fc2e | Home Peek Series, Peek Series banner |
| `garden-walk` | photo-1559234938-b60fff04894d | Senior Housing |
| `community` | photo-1764173039543-f9f197744e1b | About banner |
| `roses` | photo-1761839257513-a921710a4291 | About |
| `hug-denim` | photo-1646663133945-db03f563076a | Reviews banner |
| `couple-sofa` | photo-1758691031787-90867cb6fb2c | FAQ banner |
| `porch` | photo-1625602812206-5ec545ca1231 | Resources banner |
| `phone` | photo-1758876022836-70b89d3e6944 | Contact banner |
