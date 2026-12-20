# AI With Cole

The Next.js storefront exports to out/. Firebase Hosting redirects checkout to the Cloudflare Worker so the payment session and API share an origin. Selar delivers access through Join Telegram Group on the receipt. Keep the external redirect disabled in Selar so buyers can reach Get Telegram Link.

Use Node 24 and npm ci. Copy .env.example to .env.local and supply the public Firebase and Turnstile settings. Run npm test and npm run build before firebase deploy --only hosting --project aiwithcole.

Cloudflare deployment is separate. Review wrangler.jsonc, D1 migrations and Worker secrets before deploying. Never put private keys in NEXT_PUBLIC variables or commit local credentials.
