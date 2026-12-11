# Manomay – The Interior Studio (Digital Showroom MVP)

Independent Digital Showroom concept built with **React 18 + Vite + Tailwind CSS + Lucide Icons** for **Manomay – The Interior Studio**, K-14 Old Railway Road, Sector 5, Gurugram, Haryana.

Prepared by **Prashant Singh** (Digital Solutions Consultant).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output directory: `dist/`

## Render Static Site Deployment

1. Push this repository to GitHub (suggested repo name: `manomay-interior-studio`).
2. In Render Dashboard, click **New + → Static Site** (or **New + → Blueprint** to auto-read `render.yaml`).
3. Connect the GitHub repository and verify settings:
   - **Name:** `manomay-interior-studio`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Rewrite Rule (already included in `render.yaml` and `public/_redirects`):
   - **Source:** `/*` → **Destination:** `/index.html` → **Action:** `Rewrite`
5. Click **Create Static Site**. Expected URL: `https://manomay-interior-studio.onrender.com`.

## Verified Business Facts Included

- **Address:** K-14, Old Railway Road, near Chintpurni Mandir, Sector 5, Gurugram, Haryana 122006
- **Phone / WhatsApp:** +91 87000 12014
- **Email:** manomayhomedecor@gmail.com
- **Hours:** Monday – Sunday, 10:00 AM – 7:30 PM
- **Google Maps:** https://maps.google.com/maps?cid=8608062813840450451
