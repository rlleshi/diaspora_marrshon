# Diaspora Zbarkon

Albanian-first site of **Flamingo Revolution Diaspora**, the Albanian diaspora in
the Flamingo Revolution. It began as **Diaspora marshon**, the site for the diaspora
marches in Tirana.

The app currently combines:

- A bilingual homepage and an about page with the mission statement.
- WhatsApp-first coordination for the diaspora.
- A source-linked protest participation tracker.
- The protest map: the volunteer Flamingo Map, embedded on click.
- The diaspora's history: protests abroad, the convoys and marches in Tirana, the help beyond the square.
- A source-backed government-scandal dossier.
- Suggested clothing/download resources.
- A site-wide Flamingo Bot assistant, served by the independent bot project.
- A hidden legacy pledge form backed by Firebase, Turnstile, rate limits, and email confirmation.

## Routes

- `/` - Albanian homepage.
- `/en` - English homepage.
- `/pulsi` - Albanian protest participation tracker.
- `/en/pulsi` - English protest participation tracker.
- `/harta` - Albanian protest map (embeds https://pomodoren.github.io/flamingo-map/ on click).
- `/en/harta` - English protest map.
- `/marshimi` - Albanian protests page, a story in six chapters: the spark, the wave, the violence, accountability, the diaspora, today (the URL dates from when it was the march page).
- `/en/marshimi` - English protests page.
- `/rreth-nesh` - Albanian about page (who we are, mission and principle).
- `/en/rreth-nesh` - English about page.
- `/veshja` - Albanian page of the summer-march shirts, kept as history (downloads).
- `/en/veshja` - English page of the summer-march shirts.
- `/liste_vuajtjesh` - Albanian government scandal dossier (33 case files, 2013–2026).
- `/en/liste_vuajtjesh` - English page chrome for the scandal dossier; the report text itself is Albanian-only.
- `/confirm-email` - legacy pledge confirmation route.
- `/api/pledges` - legacy pledge submission API.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` if you need the pledge API locally.

3. For the visible public pages and tracker, no Firebase credentials are needed.
   The Flamingo Bot uses its separately deployed service. To point local
   development at another bot service, set `FLAMINGO_BOT_URL` in `.env.local`.

4. For the legacy pledge flow, configure:

   ```bash
   APP_BASE_URL=http://localhost:3000
   ALLOWED_FORM_ORIGINS=http://localhost:3000
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=
   TURNSTILE_SECRET_KEY=
   RESEND_API_KEY=
   EMAIL_FROM=
   RATE_LIMIT_SALT=replace-with-long-random-value
   EMAIL_CONFIRMATION_SECRET=replace-with-long-random-value
   FIREBASE_PROJECT_ID=
   FIREBASE_CLIENT_EMAIL=
   FIREBASE_PRIVATE_KEY=
   ```

   Optional collection overrides:

   ```bash
   FIREBASE_PLEDGES_COLLECTION=pledges
   FIREBASE_EMAIL_CONFIRMATIONS_COLLECTION=email_confirmations
   FIREBASE_CONSENT_VERSIONS_COLLECTION=consent_versions
   FIREBASE_RATE_LIMIT_COLLECTION=rate_limit_events
   ```

5. Run the dev server:

   ```bash
   npm run dev
   ```

In local development, the API skips Turnstile if `TURNSTILE_SECRET_KEY` is empty and logs confirmation links if Resend is not configured. Production pledge-form usage requires real Turnstile, Resend, Firebase, rate-limit, and email-confirmation secrets.

## Useful Commands

```bash
npm run typecheck
npm run build
node scripts/export-pulsi-csv.mjs        # after a new Pulsi day
node scripts/refresh-map-snapshot.mjs    # newer protest-map counts for the homepage and /harta
```

Run `npm run typecheck` before committing. Run `npm run build` before release when route structure, assets, or tracker rendering changes.

## Content Structure

- `lib/content.ts` - homepage, route, WhatsApp, demands, history, hidden form, and confirmation copy.
- `lib/explainer-content.ts` - the homepage's "What is happening in Albania?" section for newcomers; update the last `timeline` entry and the last `summary` line after a turning point. The timeline shows on the history page. Question bodies and the survey are kept but not shown.
- `lib/about-content.ts` - about page connecting copy; states only what the site says elsewhere.
- `lib/shirts-content.ts` - shirt page copy and country/version metadata.
- `lib/scandals-content.ts` - scandal dossier page chrome (bilingual) and category/status ordering.
- `data/participation.ts` - protest participation index data, daily notes, sources, and chart events.
- `data/scandals.ts` - the 33-record scandal dossier (Albanian-only, verbatim from `docs/skandalet-e-qeverisjes-rama.md`; see that doc for methodology).
- `components/home-page.tsx` - public campaign homepage.
- `components/live-tracker-page.tsx` - `/pulsi` wrapper and localized tracker page copy.
- `components/participation/ParticipationChart.tsx` - interactive SVG chart.
- `components/participation/geometry.ts` - deterministic chart geometry helpers.
- `components/shirts-page.tsx` - clothing/download resources.
- `components/scandals-page.tsx` - `/liste_vuajtjesh` wrapper: hero, stats dashboard, status composition bar.
- `components/scandals-explorer.tsx` - client-side category filters, chronology ruler, and expandable case-file cards.
- `docs/` - campaign source assets, posters, maps, and the scandal research dossier.
- `public/` - deployable public images, QR code, and shirt previews.
- `specs/Features.md` - feature ledger for major product changes over time.

## Updating The Protest Pulse

To add a new protest day:

1. Add a new entry to `participation` in `data/participation.ts`.
2. Include `day`, `date`, `saturday`, `peak`, `mean`, `median`, `source`, and localized `note`.
3. Add `noteLink` only when one word or phrase in the note should link to supporting material.
4. Add or adjust `participationEvents` only for major explanatory moments.
5. Update `/pulsi` and `/en/pulsi` metadata if the day count changes.
6. Run `node scripts/export-pulsi-csv.mjs` to refresh `crowd-analysis/data/protest_days.csv`.
7. Run `npm run typecheck`.
8. Run `npm run build` before deploying.

The tracker is a normalized participation index, not an exact official crowd count. It covers every protest day since 31 May 2026 and supports all-days, recent, monthly, and weekly views. Keep methodology and disclaimer language honest about camera and model limitations.

## Design System

The site keeps Flamingo's typefaces and pink, on a sober charcoal-and-white ground
(hairlines, square corners, no tilts; the cards in sliders have the sister site's ink border and offset shadow). The menu and footer are *Protestat* (the history
page), *Projektet* (Pulsi, map, scandals, safety, shirts) and *Rreth nesh*. The homepage
is in sections: *Numrat*, *Protestat*, *Foto*, *Projektet*, *Bashkohu*. The chronology is on the history page.

- `lib/chrome-content.ts` - menu pages (`projectLinks`), homepage section names, header and footer labels.
- `app/flamingo-tokens.css` - palette, fonts and the dark theme. Use these variables, never raw colors.
- `app/flamingo.css` - the frame and shared blocks.
- `app/globals.css` - what is particular to one page (the Pulsi chart, the dossier, the safety guide).
- `components/card-slider.tsx` - the bordered picture cards. Project pictures are in `public/projects/` (screenshots of the pages).
- `components/page-hero.tsx` - page titles and key numbers.

`public/brand/` holds the movement's wordmarks and the site's own logo, `flamingo-diaspora-dark.svg`
(the Flamingo lettering with "Diaspora" in Poppins ExtraBold, outlined). `flamingo-icon.svg` is the
source of the favicon files in `app/`.

## Coordination Model

The visible site is WhatsApp-first:

1. Users scan the QR or open WhatsApp.
2. Users join the group directly without admin approval.
3. New members post the short intro template.
4. Organizers moderate spam and reset the public invite link if abuse increases.
5. Sensitive logistics stay in private organizer channels.

The older form is still present in the codebase but hidden on the homepage. Re-enable it only if structured participant data becomes operationally useful again.

## Flamingo Bot

The site embeds the independently deployed `flamingo-bot` web component on
public pages. Its bundle, media, and chat API are owned by the bot project;
this repository only hosts the widget and applies the current page language and
site color tokens. The default service is
`https://flamingo-bot-949711463853.europe-west3.run.app`.

Production browsers contact that service directly. Its
`FLAMINGO_ALLOWED_ORIGINS` must include both
`https://diaspora-zbarkon.com` and `https://www.diaspora-zbarkon.com`.
Local development uses a narrow `/api/flamingo-bot/` relay for the widget
bundle, known avatar assets, and chat requests; it returns 404 in production.
The bot service enforces its own per-visitor and daily quotas. Content updates
on this site do not appear in answers until the bot's separate ingestion runs.

## Firebase Access Model

Public users never write directly to Firestore. The app writes through server routes using Firebase Admin SDK.

`firestore.rules` denies public client reads and writes:

```txt
allow read, write: if false;
```

Trusted organizers should use individual Google/Firebase IAM access if Firebase Console review is needed. Do not share service-account keys between organizers.

## Security Notes

- Moderate the open WhatsApp group actively and reset the invite link if spam increases.
- Do not publish participant lists, private phone numbers, or sensitive organizer data.
- Keep private logistics out of public copy unless safe.
- Keep Turnstile, rate limits, origin checks, and email confirmation active if the pledge form is re-enabled.
- Treat participation numbers as estimates/index values unless independently verified.

## Reproducing the Participation Analysis

The analysis code, pinned CLIP-EBC submodule, source manifest, model setup, and reproducibility notes live in [crowd-analysis/README.md](crowd-analysis/README.md).

<!-- Deployment integration verification marker. -->
