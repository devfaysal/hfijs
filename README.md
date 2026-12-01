# HF IJS

The site is static. Edit the HTML, styles, scripts and original media directly in `dist/`.

## Local preview

From the project root with Node.js 24 installed, run `npm ci`, then `npm run dev`. Wrangler prints the local URL.

## Cloudflare Workers

This site is configured for Cloudflare Workers Static Assets in `wrangler.toml` (`[assets].directory = "./dist"`). In Cloudflare Workers Builds, leave the build command empty and use `npx wrangler deploy` as the deploy command. For a direct deployment, authenticate Wrangler with the intended Cloudflare account, then run `npm run deploy` from the project root. The configured Worker name is `hfijs`.
