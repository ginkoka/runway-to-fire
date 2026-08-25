# Runway to FIRE

A banker's journal on personal finance, lifestyle (including luxury travel), and the road to
early retirement — written under a pseudonym.

- **Site**: [Astro](https://astro.build) — fast, static, deploys free
- **Content**: [Sanity](https://www.sanity.io) — free-tier headless CMS with a browser editor,
  built-in photo handling, and a hosted Studio you can write from anywhere

Posts live in Sanity, are tagged (`Personal Finance`, `Lifestyle & Travel`, `Retirement Life`),
and can optionally carry a structured **review** block (overall rating + a breakdown like
Seat/Service/Food for a flight, or Room/Amenities/Value for a hotel) — use it for flight, hotel,
and restaurant write-ups; skip it for everything else.

## Project layout

```
.
├── src/            Astro site (pages, layouts, components, Sanity client)
├── public/          Static assets (favicon)
└── studio/          Sanity Studio — the CMS you write posts in
```

## 1. Set up Sanity

1. Create a free account at [sanity.io](https://www.sanity.io) and run:
   ```
   cd studio
   npm install
   npx sanity init
   ```
   When prompted:
   - Choose **Create new project** (name it e.g. "Runway to FIRE")
   - Use the **production** dataset, visibility **public** (lets the static site read content
     without an auth token)
   - When it asks to configure the local project, tell it "No" — this repo already has the
     schema (`schemaTypes/`) and config (`sanity.config.ts`) checked in; `init` just needs to
     create the hosted project and link its ID.
2. Note the **Project ID** it prints (also visible at [sanity.io/manage](https://www.sanity.io/manage)).
3. In `studio/`, create a `.env` (or export in your shell) with:
   ```
   SANITY_STUDIO_PROJECT_ID=your-project-id
   SANITY_STUDIO_DATASET=production
   ```
4. Start writing locally:
   ```
   npm run dev
   ```
   This opens the Studio at `http://localhost:3333` — a browser editor for posts, tags, ratings,
   and photo uploads.
5. **Host the Studio for free** so you can write from anywhere without running it locally:
   ```
   npx sanity deploy
   ```
   This publishes it to `https://your-chosen-name.sanity.studio`.

## 2. Connect the Astro site to Sanity

In the repo root:

```
cp .env.example .env
```

Fill in the same project ID and dataset:

```
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

Then:

```
npm install
npm run dev
```

The homepage will show a setup message until Sanity is configured, and an empty state once
configured but before you've published a post.

## 3. Deploy the site for free

Push this repo to GitHub (already done), then connect it to either:

- **[Vercel](https://vercel.com)** — "Add New Project" → import this repo → framework preset
  "Astro" is auto-detected → add the two `PUBLIC_SANITY_*` env vars in project settings → deploy.
- **[Netlify](https://netlify.com)** — "Add new site" → import this repo → build command
  `npm run build`, publish directory `dist` → add the same env vars → deploy.

Both have free tiers that cover a personal blog comfortably.

### Rebuilding when you publish a new post

Since the site is static, it needs a rebuild to pick up new Sanity content. Easiest fix: in
Sanity's project settings, add a **webhook** (Manage → API → Webhooks) that POSTs to your
hosting provider's **deploy hook** URL (Vercel/Netlify project settings → "Deploy hooks") on
`publish` events. Then hitting "Publish" in the Studio triggers a rebuild automatically.

## Writing a post

In the Studio:

1. **New → Post**
2. Fill in title (slug auto-generates), excerpt, a main image, tags, and the body
3. If it's a flight/hotel/restaurant write-up, fill in the optional **Review** field for the
   star rating and breakdown
4. Add extra photos in the **Photo gallery** field if you want a shot lineup at the end
5. Hit **Publish**
