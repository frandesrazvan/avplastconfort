# Deployment

The site is hosted on Netlify at https://avplastconfort.ro. `www.avplastconfort.ro` redirects to it. There is no build step: the repository root is the site.

## After deploying a change

- Open the changed pages on a phone and check the call button and the form.
- If you added a page, add it to `sitemap.xml`.

## One-time setup for search

1. Verify `avplastconfort.ro` in [Google Search Console](https://search.google.com/search-console) as a Domain property (a DNS TXT record at the domain registrar).
2. In Search Console, submit `https://avplastconfort.ro/sitemap.xml` under Sitemaps.
3. Use URL Inspection on the home page and click Request indexing.
4. Check the Pages report after a week or two to see which pages are indexed.

## Contact form

The form sends to `contact@avplastconfort.ro` through FormSubmit. After the first deploy with a new address, submit the form once and click the activation link FormSubmit emails to that inbox. Until then, requests are not delivered. Test the form once a week.
