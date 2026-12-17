# Mom's private Atomy dashboard

A private web app (Korean first, with an English switch) for:

- **가계도 / Family tree**: everyone in the line, who they're placed under, and which member number new sign-ups should use right now.
- **연락처 / Contacts**: business partners and consumers, imported from an iPhone contacts file or added by hand.
- **메시지 / Send message**: write once, pick partners, consumers or everyone, then send to each person with one tap (KakaoTalk, text/iMessage, or a single BCC email). It remembers who has already received each message.

It runs free on Cloudflare (a Worker, a D1 database, and Cloudflare Access for login). Only the emails you allow can open it.

## One-time setup (about 15 minutes)

1. Install and log in: `cd dashboard && npm install && npx wrangler login`
2. Create the database: `npx wrangler d1 create atomy-dashboard` and paste the printed `database_id` into `wrangler.toml`.
3. Create the tables: `npm run db:init`
4. Deploy: `npm run deploy`. Note the `https://atomy-dashboard.<you>.workers.dev` address.
5. Lock it with Cloudflare Access (free for up to 50 people):
   - Cloudflare dashboard → Zero Trust → Access → Applications → Add → Self-hosted.
   - Domain: the workers.dev address above. Policy: Allow, Include → Emails → Mom's email and yours.
   - Login method: One-time PIN (a code is emailed to you; no passwords).
   - Copy the application's **Audience (AUD) tag** and your team domain (`<team>.cloudflareaccess.com`).
6. Put those into `wrangler.toml` under `[vars]` (`ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`, `ALLOWED_EMAILS`) and run `npm run deploy` again.

The API refuses every request that doesn't carry a valid Access login for an allowed email, even if Access were switched off by mistake.

## Running it locally

```
npm install
npm run db:init:local
npm run dev        # http://localhost:8787, login check skipped for local testing only
```

## On Mom's iPhone

Open the address in Safari → Share → **Add to Home Screen**. It then opens like an app.

## How sending works, and why

KakaoTalk and iMessage don't let any website send messages from a personal account automatically. So for each person the app:

- **KakaoTalk**: copies the message and opens KakaoTalk; she picks the person and pastes.
- **Text**: opens Messages with the number and message already filled in; she taps send.
- **Email**: one button opens a single email to everyone, with addresses hidden (BCC).

Each person is ticked off as she goes, and unsent people stay at the top.
