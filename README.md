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

Each page is a standalone `index.html`. The header and footer are repeated on every page, so to change the phone number, email, or an address, use find-and-replace across all `.html` files. The JSON-LD business info in the `<head>` of `/index.html` and `/contact/index.html` also contains them.

Styles are in `assets/css/site.css`. Brand colors come from the logo: navy `#365671` and seafoam `#98d3d1`.

## Images

All photos and the logo come from the old CarePlanners site, resized and optimized: the team photo, team headshot collage, Steven B.'s photo, and an event photo. Team members on the About page show initials until individual headshots are supplied. See `CONTENT-NEEDED.md`.
