# Cloudflare Pages CMS setup — Prof. (Dr.) Dhirender Kaushik

This is a Cloudflare Pages website with a real password-protected admin panel backed by Cloudflare D1 and R2. It is not just a local browser editor.

## Included pages
Home (`index.html`), About, Professional Journey, Research, Publications, Blog, Media, Contact, article detail (`post.html`) and Admin (`admin.html`).

## 1. Create Cloudflare resources
In Cloudflare dashboard:
- Create a D1 database named `dhirender-kaushik-content`.
- Open D1 Console and run the SQL in `schema.sql`.
- Create an R2 bucket named `dhirender-kaushik-media`.

## 2. Configure Pages project bindings
Cloudflare Pages → your project → Settings → Functions:
- D1 database binding: variable name `DB`, select the D1 database.
- R2 bucket binding: variable name `MEDIA`, select the R2 bucket.

## 3. Configure secrets
Pages → Settings → Variables and Secrets → Production:
- `ADMIN_PASSWORD`: choose a strong unique password.
- `SESSION_SECRET`: generate a long random secret (at least 32 random characters).
Optional:
- `PUBLIC_ASSET_URL`: leave blank to serve uploads through `/media/<key>` using the included Pages Function.

Add the same bindings/secrets to Preview only if you want admin functionality on preview deployments. Never put the password or secret in HTML, JS, Git, or wrangler.toml.

## 4. Deploy
Push the entire folder to GitHub, then connect it to Cloudflare Pages:
- Framework preset: None
- Build command: leave blank
- Build output directory: `.`
- Root directory: `/`
The `functions/` directory must be at the project root for Pages Functions to deploy.

If using Wrangler CLI, replace `database_id` in `wrangler.toml` with the real D1 ID. Add secrets with `wrangler pages secret put ADMIN_PASSWORD` and `wrangler pages secret put SESSION_SECRET`. Create the D1 and R2 bindings for the Pages project.

## 5. Admin usage
Open `https://YOUR-DOMAIN/admin.html` and sign in with `ADMIN_PASSWORD`.
You can create, edit, publish, unpublish and delete posts. Upload featured images to R2. Draft posts are not publicly listed. Published posts appear on Blog and open at `post.html?slug=...`.

## Security / limitations
- Session cookie is HttpOnly, Secure, SameSite=Strict and expires after 8 hours.
- This starter CMS uses one admin password stored as a Cloudflare secret. There is no public sign-up or user management.
- Use a strong password and keep the SESSION_SECRET private.
- Article content field accepts HTML. Only trusted admin should have access.
- Add your real domain to canonical URLs and sitemap before production.
- Review all academic facts, publication details, and media claims before publishing.
- Contact page remains informational; it does not store contact form messages.

## Important
The admin panel becomes fully functional only after D1, R2, and the two secrets are configured. Static Pages deployment alone will display the website but cannot save blog posts.


## Public navigation
The Admin page is intentionally not shown in the public website navigation or footer. Access it directly at `/admin.html`.
