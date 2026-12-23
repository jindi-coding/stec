# STEC corporate website

A static Next.js website. Enquiries are made directly via email, phone or WhatsApp; there is no enquiry form, login, admin dashboard, SMTP integration or database.

## Build

```bash
npm ci
npm run build
```

The generated `out/` directory is the complete static website. Serve it using Nginx, Apache or any static file host. A Node.js process is only required to build the site, not to host it. For local development use `npm run dev`.

For deployment, upload the contents of `out/` to the STEC site's dedicated document root, with directory indexes enabled and 404 responses served from `404.html`. With Nginx, use `try_files $uri $uri/ =404;` and `index index.html;` in the STEC virtual host. Configure HTTPS for the chosen domain.

The optional build-time `NEXT_PUBLIC_SITE_URL` sets the public metadata and sitemap base URL; the default is https://www.stec.co.za.

If upgrading an existing installation, back up any legacy enquiry data before replacing or retiring the old application. Never copy the old data directory into the public document root.
