# A'nY EVENTS — The Art of Extraordinary Experiences

A responsive React + Vite website for A'nY EVENTS. The project includes eight routes, a photo portfolio with category filters and a keyboard-accessible lightbox, an 11-service catalogue, and a validated three-step event enquiry flow.

## Run locally

1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env.local` and configure `VITE_ENQUIRY_ENDPOINT` only when a real secure submission endpoint is ready.
4. Run `npm run dev` and open the local URL Vite prints.
5. Run `npm run build` to create the production site in `dist/`; `npm run preview` serves that output locally.

## Edit the website

- Business identity, address, contact fields, social links and endpoint: `src/data.js`.
- Service names, descriptions, images and gallery captions/categories: `src/data.js`.
- Add genuine testimonials to the `testimonials` list in that file. The live site currently shows an honest empty state.
- Replace the supplied photos in `public/assets/` and update the matching paths and alternative text in `src/data.js`.
- Replace `public/assets/any-logo.png` with the original logo asset, keeping its square proportions and filename.
- Homepage copy and page layouts: `src/App.jsx`.
- Brand palette, type and responsive layouts: `src/styles.css`.

## Enquiries and contact details

No official phone, WhatsApp number, email, or social URLs were supplied, so these links are intentionally omitted. The supplied Hyderabad address is marked unconfirmed and has no map embed. Confirm it with the business owner before publishing it prominently.

The booking form validates each step in the browser. Without `VITE_ENQUIRY_ENDPOINT`, submission explicitly says that no enquiry was sent. Configure a secure HTTPS backend endpoint that accepts JSON, validates fields server-side, rate-limits spam, stores submissions safely and sends any email notification server-side. Do not put private keys in Vite variables or frontend code. Configure privacy and retention information before collecting real customer data. The frontend sends a POST request to the configured endpoint and reports success only for a successful response.

## Production and Hostinger deployment

Run `npm run build`, then upload the contents of `dist/` into the Hostinger site's `public_html/` directory. The included `public/.htaccess` rewrites client-side routes to `index.html` on Apache hosting. Update `public/sitemap.xml` and the sitemap URL in `public/robots.txt` with the verified production domain before deployment. Set any endpoint configuration in the build environment before building; Vite variables are public and must never contain secrets. Enable HTTPS in Hostinger.

## Project notes

Content is edited in source files and requires a new build and deployment; there is no CMS/admin dashboard. The supplied event photos are used as supplied photographs without invented client identities, dates or captions. Engagement and Haldi/Mehendi filters intentionally remain empty until matching confirmed images are supplied. Reviews, ratings, awards, business statistics, packages and business contact data have not been invented.
