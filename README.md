# PWD Events — website

Next.js (App Router) + TypeScript + Tailwind CSS. Bilingual site (Polish by default, English under `/en`) for a company that rents equipment for IT competitions and supports organizing them.

## Running locally

```bash
npm install
npm run dev
```

The site is available at [http://localhost:3000](http://localhost:3000).

## Form configuration

The forms (quick inquiry on the homepage and the full form on `/contact`) send emails via [Resend](https://resend.com). Without an API key the forms still work and show an honest message asking to get in touch directly, instead of a fake success confirmation.

Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY` to make emails actually send.

## Known content gaps

Company data in `src/content/company.ts` (address, NIP, REGON, KRS, phone, email, social media) is already filled in with real values. Still remaining:

- `src/content/team.ts` — Jakub Rożek's and Paweł Dietrich's bios are still placeholder text to be replaced.
- `src/content/documents.ts` — "Regulamin najmu sprzętu" (equipment rental terms) has no `href` yet, so it shows as "Coming soon" on `/documents`.
- `src/content/trusted-by.ts` — still client placeholders; the section is deliberately commented out in `page.tsx` and `services/page.tsx` until real logos are ready.

## Content structure

- `src/content/` — business data (equipment, team, news, documents), bilingual directly in the records
- `messages/pl.json`, `messages/en.json` — UI copy (navigation, buttons, form labels)

## Production build

```bash
npm run build
npm run start
```
