# Mandir website template

A bilingual (Hindi / English) temple website in Next.js 16, with six designs to choose from. It covers the deity, the mandir, the pujaris, services and fees, darshan and aarti timings with an "open now" line, live darshan and YouTube videos, a photo gallery, festivals and notices, UPI donations, FAQs, contact details, and a booking form that emails the temple and offers a pre-filled WhatsApp message.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill it in (see below)
npm run dev                  # http://localhost:3000 (also reachable from phones on your Wi-Fi)
```

## Images

`input/images/` has 96 generation prompts (16 per theme). Save each result at the path it names under `public/images/<theme>/`, then run `npm run images`.

## Setting up a temple

Everything a visitor reads lives in **`src/content/temple.ts`**. Every visible string has `hi` and `en`. The shape is defined and documented in `src/content/types.ts`.

| What | Where in `temple.ts` | Notes |
| --- | --- | --- |
| Design | `theme` | `vrindavan`, `shakti`, `minimal`, `sandhya`, `kailash`, `dravida` |
| Sample banner | `sample` | Set to `false` once real content is in. While `true`, search engines are told not to index the site. |
| Photos | `public/images/<theme>/<key>.jpg` | Each image has a `key` (`deity`, `mandir`, `gallery-3`, …). Drop a file with that name in the theme's folder and it appears; missing ones show a labelled slot. See `input/images/README.md` for the full list and generation prompts. Setting `src` on an image overrides this. Remote images need their host added in `next.config.ts`. |
| Timings | `schedule.seasons` | 24h `"HH:MM"`, India time. Each season lists the months it covers. |
| Live darshan | `live.youtubeChannelId` | The channel ID (starts with `UC`). |
| Videos | `videos[].youtubeId` | The part after `watch?v=`. |
| Services and fees | `services`, `serviceCategories` | `price: null` shows "Fee on request". |
| WhatsApp | `contact.whatsapp` | Digits with country code, e.g. `919876543210`. Empty hides every WhatsApp button. |
| Phone, map | `contact.phones`, `contact.mapQuery` | `mapQuery` is a Google Maps search string or `"lat,lng"`. |
| Donations | `donation.upiId`, `donation.bank` | The UPI QR is generated from `upiId`. Empty shows a placeholder, never a fake QR. |
| Notices | `announcements` | Set `until: "YYYY-MM-DD"` to hide a notice automatically after that date. |
| Festivals | `festivals` | Past ones drop off automatically. The sample dates are illustrative only. |

Interface labels (buttons, headings, form text) are in `src/lib/i18n.ts`.

## Booking enquiries

The form posts to `/api/enquiry`, which validates the request, applies spam traps (a honeypot, a 3-second minimum and a per-IP rate limit), and emails the office through [Resend](https://resend.com). Each email carries the details in both English and Hindi, a reference number, a reply-to set to the visitor's email, and a link to reply on WhatsApp.

After sending, or if sending fails, the visitor gets a **Send on WhatsApp** button that opens WhatsApp with the same details pre-filled, addressed to `contact.whatsapp`.

Environment variables (`.env.local` locally, Project Settings → Environment Variables on Vercel):

| Variable | |
| --- | --- |
| `RESEND_API_KEY` | From resend.com → API Keys |
| `ENQUIRY_TO_EMAIL` | The temple office's address; comma-separate several |
| `ENQUIRY_FROM_EMAIL` | An address on a domain verified in Resend, e.g. `Mandir <enquiry@yourtemple.org>`. `onboarding@resend.dev` works for testing, but only delivers to your own Resend account email. |
| `DEMO_MODE` | `true` shows the design switcher; keep it `false` in production |

Without a key, the form tells the visitor plainly that nothing was sent and points them to WhatsApp.

## Language

A toggle in the header swaps Hindi and English on the same URL and remembers the choice for a year (cookie). On a first visit the language follows the browser (`Accept-Language`). If that is neither Hindi nor English, it falls back to `fallbackLang`.

## Designs

| Theme | For | Hero | Motion |
| --- | --- | --- | --- |
| Vrindavan heritage | Krishna and Radha temples | Darshan under a cusped arch, centred mast | Falling petals |
| Shakti / Devi | Devi temples | Medallion ringed in chunri dots, toran across the top | Swaying toran |
| Modern minimal | Trusts and institutions | Large headline over a wide photo | None |
| Sandhya aarti (dark) | Temples that stream darshan | Haloed darshan, live stream first | Rising incense, flickering diyas |
| Kailash | Shiva temples | Darshan under a crescent moon, layered peaks | Slow snow |
| Dravida | South Indian temples | Darshan inside a stepped gopuram | Kolam drawn once |

Tokens and per-theme rules are in `src/app/themes.css`; shared layout is in `src/app/globals.css`. Every looping animation stops off-screen, has a visible pause button in the header, and is off entirely for visitors who prefer reduced motion.

**Demo mode:** with `DEMO_MODE=true`, a "Switch design" button appears at the bottom centre, and links like `/?theme=shakti&lang=en` open a specific design directly. That makes it easy to send a prospective temple one link per design.

## Deploying to Vercel

1. Push the repo and import it in Vercel (framework preset: Next.js).
2. Add the environment variables above.
3. In Resend, verify the temple's domain (DNS records) and use it in `ENQUIRY_FROM_EMAIL`.
4. Set `seo.siteUrl` in `temple.ts` to the live domain, and `sample: false`.

## Moving to a CMS later

Pages read content only through `getTemple()` in `src/lib/content.ts`. To move to Sanity, Decap or similar, make that function fetch from the CMS and return a `TempleConfig`. No page or component needs to change.

## Project layout

```
src/
  content/       temple.ts (the content), types.ts (its shape)
  app/           routes, layout, globals.css, themes.css, api/enquiry
  components/    hero, header, form, gallery, timings, etc.
  lib/           i18n, themes, schedule (open-now logic), enquiry validation, formatting
  proxy.ts       demo-mode ?theme= / ?lang= links
scripts/
  scan-images.mjs  finds images in public/images and writes src/content/images.manifest.json
input/images/      prompts for the 96 theme images
```
