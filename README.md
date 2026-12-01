# HF IJS

The site is static. Edit the HTML, styles, scripts and original media directly in `dist/`.

## Local preview

From the project root with Node.js 24 installed, run `npm ci`, then `npm run dev`. Wrangler prints the local URL.

## Cloudflare Pages

Use `dist` as the build output directory and leave the build command empty. For a direct deployment, authenticate Wrangler with the intended Cloudflare account, then run `npm run deploy` from the project root. The configured Pages project name is `hfijs`.
