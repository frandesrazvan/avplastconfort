# AV Plast Confort website

Static site for AV Plast Confort, a PVC and aluminium windows and doors installer in Târgu Mureș. Live at https://avplastconfort.ro (Netlify).

Plain HTML, one stylesheet, one script. No build step.

## Structure

```
index.html                  Home page (products, projects, team, reviews, contact form)
404.html                    Not-found page (Netlify serves it automatically; uses root-relative links)
robots.txt, sitemap.xml     For search engines. Add every new page to sitemap.xml.
css/styles.css
js/main.js                  Mobile menu, reviews carousel, contact form, conversion tracking
images/
pages/
  ferestre-pvc.html         One page per service
  ferestre-aluminiu.html
  usi-de-intrare.html
  usi-culisante.html
  inchideri-terase.html
  garantie.html, montaj.html, service.html, termeni-si-conditii.html
  projects/                 One page per finished job
```

Every page has its own `<title>`, meta description, canonical URL and Open Graph tags. The home page also has LocalBusiness structured data (JSON-LD). Keep the phone numbers, hours and area there in sync with the Google Business Profile.

## Adding a page

Copy the closest existing page, then change the title, description, canonical and `og:` URLs, the breadcrumb, and the content. Link it from the footer or from a related page, and add it to `sitemap.xml`.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co) at `contact@avplastconfort.ro`. The first submission to a new address sends an activation email to that inbox; nothing is delivered until someone clicks the link in it. After any change to the address, send a test request and confirm it arrives.

## Conversion tracking

`js/main.js` sends `generate_lead` (form sent), `phone_click` and `email_click` events to GA4 (`gtag`) or Plausible if either is installed on the page. No analytics script is installed yet.

## Running locally

```
python -m http.server 8000
```

Then open http://localhost:8000. Links between pages need a server; they do not work from `file://`.
