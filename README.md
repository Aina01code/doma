# GreenScape Landscaping Services

A single-page landscaping services website built with Next.js App Router, React, TypeScript and Tailwind CSS 4.

## Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Enquiry form configuration

The contact form sends enquiries through [Resend](https://resend.com). Configure these server-only environment variables locally in your environment file and in the Vercel project before enabling live enquiries:

- `RESEND_API_KEY`: Resend API key.
- `CONTACT_TO_EMAIL`: verified business inbox that should receive enquiries.
- `CONTACT_FROM_EMAIL`: sender address on a domain verified with Resend.

See `.env.example` for the variable names. Do not commit environment files or real credentials.

When the variables are not configured, the form displays a clear message that the enquiry has not been sent. It never shows a false success confirmation.

## Checks

```bash
npm run lint
npm run build
```

## Content that must be confirmed before launch

The previous sample phone number, street address, experience and project counts, reviews, ratings, award and social links have been removed because they were not verified in the repository. Add real business contact details, service area, approved project photography, verified testimonials and social profiles only after the business owner confirms them.