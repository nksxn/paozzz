# Launch checklist

## Business approval

- [ ] Confirm official menu, prices, names, food illustrations and outlet contact details. Review the printed PDF and download.
- [ ] Approve the privacy notice, retention period, enquiry recipient and lead handling before public launch.
- [ ] Confirm franchise support wording and journey. Enable formats and commercial terms only after owner approval.
- [ ] Supply approved photographs if available. Keep the gallery hidden otherwise.
- [ ] Confirm opening hours, Google Maps embed and WhatsApp independently or leave them hidden.

## Technical checks

- [ ] Set the verified domain, base path and production HTTPS settings. Remove all mock or example values.
- [ ] Connect and test a real enquiry endpoint with the team's approval, or explicitly launch with phone-only enquiries. Verify server-side validation, rate limiting, spam checks, consent, CORS and delivery. Keep credentials on the server.
- [ ] Run lint, tests, production build and browser checks. Review screenshots, keyboard focus, reduced motion, contrast, mobile text scaling and a screen reader.
- [ ] Verify phone numbers, directions, Instagram, menu deep links, original PDF download and privacy notice on phones.
- [ ] Check initial HTML, Restaurant structured data, social preview, canonical, robots and sitemap. Recheck Lighthouse on the target domain.
- [ ] Obtain publication approval before releasing dist. Retain the prior release for rollback. After release confirm links, images and enquiry routing on the live domain, and monitor failures without collecting form contents.
