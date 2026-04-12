# Elegant Interior Work

Luxury interior studio showcase built with Next.js App Router, motion-rich UI, interactive portfolio experiences, and production-ready API endpoints.

## What Is Included

- Premium marketing pages: Home, Portfolio, Services, Studio, Journal, Contact
- Interactive portfolio experience:
  - Filter/search/sort grid
  - Intercepting route modal for project detail
  - Before/after slider
  - Optional panorama viewer
- Client engagement:
  - AI concierge chat (Groq)
  - WhatsApp quick-contact widget
  - Contact and newsletter capture
- Data persistence with Prisma + PostgreSQL

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS + Framer Motion
- Prisma ORM + PostgreSQL (`@prisma/adapter-pg`)
- AI SDK + Groq
- Three.js + React Three Fiber + drei

## Environment Variables

Copy `.env.example` to `.env` and fill values:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/elegant_interior_db"
GROQ_API_KEY="your-groq-api-key"
NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER="15551234567"
NEXT_PUBLIC_SITE_URL="https://your-elegant-site.com"

# Optional / future expansion
PINECONE_API_KEY="your-pinecone-api-key"
PINECONE_INDEX="elegant-interior-index"
```

## Local Setup

```bash
npm install
npx prisma generate
npm run dev
```

Open `http://localhost:3000`.

## Build and Quality Checks

```bash
npm run lint
npm run build
```

## API Endpoints

- `POST /api/contact`
  - Validated payload with Zod
  - Persists contact inquiry to database
  - Basic per-IP rate limiting

- `POST /api/newsletter`
  - Validated payload with Zod
  - Creates newsletter subscriber with dedupe behavior
  - Basic per-IP rate limiting

- `POST /api/chat`
  - Streams responses from Groq model
  - Tool-assisted cost estimation
  - Input validation + basic per-IP rate limiting

## Prisma Notes

The app uses generated Prisma client output under `src/generated/prisma`.
Run this after schema changes:

```bash
npx prisma generate
```

## Project Scripts

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - ESLint v9 flat config checks
- `npm run prisma:generate` - regenerate Prisma client

## License

See `LICENSE`.
