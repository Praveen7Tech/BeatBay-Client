<div align="center">

<img src="public/logos/color.png" width="72" alt="BeatBay">

# BeatBay · Web Client

**Find a track. Invite a friend. Listen together.**

![React](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0F172A?logo=tailwindcss)
![Socket.IO](https://img.shields.io/badge/Socket.IO-171717?logo=socketdotio)

[Room demo](#private-room) · [Accounts](#demo-accounts) · [Artist studio](#artist-studio) · [Admin](#admin-dashboard) · [Local setup](#local-setup) · [Backend](https://github.com/Praveen7Tech/BeatBay-Backend)

</div>

BeatBay is a music streaming web app for listeners, artists and administrators. Explore music as a visitor, create a listening room with friends, or follow a release from upload to its earnings dashboard.

This independent, **non-commercial learning project** takes inspiration from Spotify. It has no affiliation with Spotify. Use only audio and artwork you own or have permission to share.

## Private Room

**One host, two guests, one queue.** Asha plays Justin Bieber’s *Sorry*, Ravi adds Ariana Grande’s *7 rings* and Nila joins partway through. Each listener keeps their own library. The room shares the listening position and queue.

[![Asha hosting Ravi and Nila with 12 songs in Up next and Friends Activity on the right](docs/images/host.png)](docs/ROOM_WALKTHROUGH.md)

**[Explore the full three-person walkthrough →](docs/ROOM_WALKTHROUGH.md)** · [Original session screenshots](docs/ROOM_WALKTHROUGH.md#original-session)

| Asha sends two invitations | Ravi accepts or declines |
| --- | --- |
| ![Two invites marked Sent](docs/images/sent.png) | ![Incoming invitation with accept and decline buttons](docs/images/ravi-accept.png) |

| Try it | What to look for |
| --- | --- |
| [Add a song](docs/images/search.png) | Search for Ariana Grande, press Enter and select **Add**. Everyone sees the updated queue. |
| [Compare Ravi’s player](docs/images/ravi-room.png) | Guests can add songs. The host controls playback and seeking. |
| [Sync Nila’s player](docs/images/nila-sync.png) | If autoplay is blocked, select **Tap to sync playback**. |
| [Go back Home](docs/images/nila-browse.png) | The active room stays visible. Personal playback remains locked. |
| [Remove a guest](docs/images/remove.png) | The host uses × under **In the room**. The × under **Up next** removes a song. |
| [Start another room](docs/images/nila-new.png) | After leaving, invite a different online friend. |

*The walkthrough pairs original session captures with staged views of the actual components. The three listeners, covers and libraries are demo data. See the [catalog references](docs/ROOM_WALKTHROUGH.md#catalog-references) for release credits.*

### Reproduce the demo

Use two separate browser profiles or devices with the [demo accounts](#demo-accounts). Have the listeners follow each other, then open **Private Room** and select **Invite**. A third listener account is optional for Nila’s perspective. [See the smaller two-listener example](docs/images/private-room.png).

## Demo accounts

Open the app and use the sign-in path for each role. The four accounts below are placeholders. Set up both listeners as mutual followers for the room demo.

| Role | Sign-in path | Demo email | Demo password |
| --- | --- | --- | --- |
| Listener A · host | `/login` | `<HOST_EMAIL>` | `<HOST_PASSWORD>` |
| Listener B · guest | `/login` | `<GUEST_EMAIL>` | `<GUEST_PASSWORD>` |
| Artist | `/artist/login` | `<ARTIST_EMAIL>` | `<ARTIST_PASSWORD>` |
| Admin | `/admin` | `<ADMIN_EMAIL>` | `<ADMIN_PASSWORD>` |

> [!WARNING]
> Use isolated, resettable demo accounts with fictional data and Stripe test mode. Keep real passwords out of Git. Share admin access privately or provide a restricted, read-only demo role in a sandbox.

## Listener walkthrough

| Step | Where to go | What happens |
| --- | --- | --- |
| Browse | `/` → `/home` | Explore shortcuts, Popular Releases and Trending Albums. Open a cover to preview a release. |
| Try an action | Play, Like, Follow or Create Playlist | A visitor sees a BeatBay account card. Choose **Keep browsing**, **Sign up for free** or **Log in**. |
| Build a library | `/login` or `/signup` | Sign in or register. Like a track, create a playlist, add songs and follow artists or listeners. |
| Listen | Song, album, playlist or liked songs | Play, pause, seek, skip and repeat. Phones use bottom navigation and hide the volume slider. |
| Listen together | `/private-room` | Invite a mutual friend. Personal audio pauses when the room becomes active. |
| Explore Premium | `/subscription` and `/premium/details` | Review plans, payment history and renewal settings. Premium gates the lyrics view. Use test payments only. |

## Artist studio

Sign in at `/artist/login` or register at `/artist/signup`.

1. **Publish a track** at `/artist/uploadTrack`. New releases require track information, cover art, audio and a plain-text `.txt` lyrics file. The [upload hook](src/core/hooks/artist/useSongUpload.ts) requests signed upload URLs, sends files directly to S3 and submits the resulting keys to the API.
2. **Create an album** at `/artist/createAlbum`. Select existing tracks and add album artwork. Use `/artist/songs` and `/artist/albums` to manage the catalog.
3. **Review performance** at `/artist/dashboard`. Open a song’s details for individual metrics, then visit `/artist/fans` to explore the audience.
4. **Explore earnings** at `/artist/revenue`. The page offers Stripe Connect onboarding when payouts are disabled. Once enabled, it shows an overview, chart, per-song results, payout history and a link to Stripe.

### How a stream becomes revenue

The personal player sends a play report after its 10-second timer. The API checks for a recent play of the same song by that listener, using the song’s duration as the cooldown. Accepted plays contribute to artist statistics.

The demo payout model allocates 90% of net receipts to the artist pool. An artist’s calculated amount depends on their share of recorded plays. For example, $1,000 of net receipts produces a $900 pool. An artist with 20% of recorded plays would be allocated $180, subject to eligibility. There is no fixed per-stream price.

The backend calculates transfers and stores the history displayed here. See the [backend earnings guide](https://github.com/Praveen7Tech/BeatBay-Backend#artist-earnings) for the payment-period and reconciliation limitations. Keep this workflow in Stripe test mode.

## Admin dashboard

Sign in at `/admin`. Open `/admin/dashboard` for platform totals and entity breakdowns. Use **Users** and **Artists** to inspect account status, and **Songs** and **Albums** to review releases. The [Revenue Dashboard](src/features/admin/pages/revenue/RevenueDashboard.tsx) at `/admin/platform/revenue` compares top artists and songs, charts platform revenue and lists payouts.

For a read-only demo, find the artist from the previous walkthrough and compare their track with the platform ranking. Avoid changing account or release status in a shared environment.

## Local setup

Start the [BeatBay backend](https://github.com/Praveen7Tech/BeatBay-Backend#run-locally) with MongoDB and Redis first. The guest experience requires the backend’s `/user/catalog/songs` and `/user/catalog/albums` routes. Use Node.js 24 and npm to match the backend build environment.

```bash
git clone https://github.com/Praveen7Tech/BeatBay-Client.git
cd BeatBay-Client
npm ci
```

Create `.env.local` alongside `package.json`. Set the API origin and supply the public identifiers for Google sign-in and test subscription plans.

```dotenv
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=
VITE_STRIPE_MONTHLY_PRICE_ID=
VITE_STRIPE_SIX_MONTH_PRICE_ID=
VITE_STRIPE_YEARLY_PRICE_ID=
```

Vite exposes `VITE_*` values to the browser. Keep database credentials, signing secrets, cloud keys and Stripe secret keys on the server.

```bash
npm run dev
```

Open [localhost:5173](http://localhost:5173). Restart Vite after changing environment values. If the catalog fails to load, check [the guest songs endpoint](http://localhost:5000/user/catalog/songs) first. If HTTP works but rooms do not, verify the Socket.IO origin and Redis connection.

## How the client works

```mermaid
flowchart TD
  A[Open BeatBay] --> B[Restore session]
  B --> G[Guest]
  B --> L[Listener]
  B --> R[Artist or admin]
  G --> C[Public catalog]
  C --> P[Account card on protected actions]
  P -->|Keep browsing| C
  P -->|Sign up or log in| B
  L --> H[Personal player and library]
  H -->|Join| S[Room player and shared queue]
  S -->|Leave| H
  R --> D[Role-specific dashboard]
```

| Layer | Responsibilities and entry points |
| --- | --- |
| Bootstrap and routing | [App](src/App.tsx) restores the session. [Routes](src/router) choose the guest, listener, artist or admin experience. The API enforces access to private data. |
| Screens and interactions | [Feature folders](src/features) group pages, components, services and types. [Shared hooks](src/core/hooks) coordinate queries, mutations, uploads and socket subscriptions. |
| State | Redux Toolkit holds session, search and room state. TanStack Query caches server results. Axios handles REST calls and token refresh. |
| Playback | [AudioProvider](src/core/context/AudioProvider.tsx) handles personal playback. [RoomContext](src/core/context/RoomContext.tsx) applies Socket.IO updates using track position and elapsed time. Guests mount neither audio provider. |
| UI | React 19, TypeScript, Vite 7, React Router, Tailwind CSS 4, Radix UI, Lucide, Framer Motion, Sonner and Recharts. Container queries adapt grids to the space between sidebars. |
| Forms and identity | React Hook Form and Zod validate input. Google OAuth complements email and OTP flows. |

The [API repository](https://github.com/Praveen7Tech/BeatBay-Backend) covers the Express and MongoDB layers of the MERN stack, Clean Architecture, SOLID, Redis, Docker, GitHub Actions and AWS deployment.

## Notifications and UI components

![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-New%20York-171717?logo=shadcnui) ![BullMQ](https://img.shields.io/badge/BullMQ-Fan%20notifications-C4302B)

<img align="right" width="230" alt="Sample notification panel with a room invite and artist releases" src="docs/images/alerts.png">

**When an artist releases a song**, the backend queues a BullMQ job in Redis. A worker looks up followers, sends live updates through Socket.IO and saves notifications in batches. Room invitations go through the room socket controller directly.

**In the browser**, the [socket listener](src/core/hooks/private-room/listners/useFriendsActivityListner.tsx) displays a Sonner toast and adds non-temporary items to [Redux](src/features/user/slice/notificationSlice.ts). The [bell menu](src/features/user/components/common/NotificationComponent.tsx) displays the unread count, recent messages and read controls.

**How the panel is built.** BeatBay uses [shadcn/ui’s New York configuration](components.json) with locally maintained [UI components](src/components/ui). The bell combines Popover, ScrollArea, Avatar, Badge and Button. Radix UI provides interaction primitives, Tailwind CSS handles styling and Lucide supplies icons.

<br clear="right">

## Checks and deployment

| Command | Purpose |
| --- | --- |
| `npm run lint -- --max-warnings 0` | Check TypeScript and React lint rules. |
| `npm run build` | Run TypeScript project checks and build the static site in `dist/`. |
| `npm run preview` | Serve the compiled client locally. Match the API and socket origin allowlists when testing on a different port. |

For Vercel, use the build command above and publish `dist/`. [vercel.json](vercel.json) rewrites deep links to the single-page app. Configure the deployed API URL at build time and allow the frontend origin on both Express and Socket.IO.

**Before a release** — Try the guest prompt on a phone, refresh a nested route, test the two-profile room walkthrough, confirm a guest cannot control host playback through the UI, and check the artist and admin dashboards with sandbox data.
