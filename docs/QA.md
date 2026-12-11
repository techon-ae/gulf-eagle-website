# QA record (local production build, port 3102)

Tested
- Build: 119 pages, tsc and eslint clean.
- Browser sweep (Playwright Chromium): 16 URLs x 1440/1024/768/375. No horizontal overflow, one h1 per page, all images have alt, no console errors, 98 internal links all return < 400. Unknown top-level URL returns 404 with custom page.
- Lighthouse (desktop / mobile): home perf 98/79, a11y 100, best practices 100, SEO 100. Detail pages 97/80-81, a11y 96-100, SEO 100.
- Admin: login, wrong password, project edit with upload and alt-text rule, job create, job application with CV, contact form, CV download (401 when signed out), status change, stats edit reaching the home page, sitemap entries.
- 301 redirects from old .php URLs, noindex header on /admin.

Not tested
- Real email delivery (no Resend key).
- Cloudinary uploads (local upload used; files added after `next start` are not served).
- Drag-and-drop reorder by hand, Tiptap toolbar by hand, admin on phone.
- Lighthouse on a real host over a real network. Mobile perf 79-81 is a throttled simulation; LCP is text, real load finished in ~0.3 s locally.

Known limits
- Unknown /projects/x, /services/x, /careers/x return 200 with a noindex meta tag (Next streams the 404 after the shell). Top-level unknown URLs return a true 404.
- Chairman and some brochure crops are low resolution (see assets-source/ASSETS.md).
