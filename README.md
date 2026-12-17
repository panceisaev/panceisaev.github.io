# Panche Isaev — professional portfolio

Static, dependency-free website for the existing GitHub Pages user-site repository: `panceisaev/panceisaev.github.io`. No server, package manager, build tool or paid hosting is required.

## Review locally before publishing

1. Unzip the package.
2. Open `index.html` in your browser, or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.
3. Review the homepage, expand case studies, switch themes, resize the window, and check the public résumé.
4. Confirm the public email, portrait, past employment titles/dates and degree wording. Career dates/titles follow Master CV V2.0 (Wileyfox and Vip dates/titles differ from the earlier LinkedIn profile); the degree field is intentionally generic pending diploma confirmation. Metrics are candidate-provided/documented, not independently audited.
5. Confirm that public disclosure of the regression timings, QA team size and international coordination is acceptable. Do not publish if you have employer confidentiality concerns.

## Deploy once you approve

1. Open https://github.com/panceisaev/panceisaev.github.io.
2. Choose **Add file → Upload files**. Drag in the CONTENTS of this folder (not the parent ZIP/folder), including the complete `assets/` directory. Replace the temporary `index.html`. Retain existing repository settings.
3. If your file picker omits .nojekyll, create an empty file named `.nojekyll` in the root through GitHub separately. This is optional for this static site.
4. Commit the files to the publishing branch (main) when ready.
5. Confirm Settings → Pages shows main / (root), and check Actions for successful deployment.
6. Open https://panceisaev.github.io/ and test navigation, themes, résumé download, email and LinkedIn links on your phone and desktop.
7. Add the URL to LinkedIn only after reviewing the live site.

GitHub Pages is public. Never upload the internal knowledge base, full project CV, tracker, reviews, salary, confidential work materials or private contact details. The provided public résumé is a separate condensed version for the portfolio.

## Files
- index.html — semantic markup, case studies and SEO metadata
- styles.css — responsive styles and theme tokens
- script.js — theme persistence, mobile menu and case navigation
- assets/ — portrait, social preview image, favicon and public résumé
- robots.txt, sitemap.xml, 404.html, .nojekyll — static site support

No trackers, remote fonts, cookies, external scripts, user data collection or contact form backend. Contact uses ordinary LinkedIn and email links. Theme choice is stored locally in the browser when storage is available.

## Maintenance
Edit career dates when employment changes; review claims before adding metrics; update the résumé and social image separately if branding changes. Keep all public files in the repository root or assets folder as packaged.
