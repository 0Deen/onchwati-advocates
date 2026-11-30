# Onchwati and Associates, Advocates: website

Next.js 14 (App Router), TypeScript and Tailwind CSS. Maroon and white identity, service-first layout.

## Run it

```bash
npm install
cp .env.example .env.local   # then edit it
npm run dev                   # http://localhost:3000
npm run build && npm start    # production
```

## What to edit

| What | Where |
| --- | --- |
| Phone, email, address, hours, social links | `lib/data.ts` (`firm`) |
| Services, FAQs, related links | `lib/data.ts` (`services`) |
| Team profiles | `lib/data.ts` (`team`) |
| Articles | `lib/data.ts` (`articles`) |
| Photos | `public/images/` (see `docs/IMAGES.md`) |
| Colours and fonts | `tailwind.config.ts`, `app/layout.tsx` |

## Before launch (please confirm)

1. **Services**: keep only the practice areas the firm offers. The list in `lib/data.ts` is a proposal.
2. **Advocate profile**: replace every `[PLACEHOLDER ...]` in `team` (education, admission year, memberships, bio). Add real associates or delete the placeholder cards.
3. **Office hours** and **social links**.
4. **Articles** are drafts. They carry a "draft awaiting review" notice until `reviewed: true`.
5. **Privacy policy and Terms** are drafts to be reviewed against the Data Protection Act, 2019.
6. Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical links, sitemap and sharing previews are correct.
7. The inquiry form stores nothing. Set `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` to have it email the firm and send a confirmation to the client; without them, inquiries are only logged on the server.

## Photos

16 of the 24 photo slots already use your supplied photographs (the two blue desk shots were toned to maroon to keep the palette). The remaining 8 slots (people portraits, hero advocate, a few article images) show placeholders until you add pictures; prompts are in `docs/IMAGES.md`.

## Included

Home, About, Services (8 pages), Team, Insights (4 articles), Contact, Consultation request, Privacy, Terms, 404, sitemap, robots, structured data, WhatsApp button, mobile menu, accessible FAQ accordions, secure inquiry API (validation, sanitising, honeypot, rate limit, security headers).
