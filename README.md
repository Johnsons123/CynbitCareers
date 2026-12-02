# Cynbit Careers — Role Finder Prototype

A responsive, accessible careers-page enhancement concept for Cynbit Technologies.

## Improvement
The current careers page presents a long list of openings. This prototype adds a role discovery layer:
- Live keyword search across role titles, departments and skill keywords
- Department quick filters and dropdown filter
- Location filter
- Result count, reset and empty states
- Role detail modal with a prefilled email enquiry CTA
- Responsive layout and keyboard-dismissable modal

## Stack
Vanilla HTML5, CSS3 and JavaScript. No framework, build step, API key or package installation required. This keeps the prototype lightweight and easy to deploy.

## Run locally
Open `index.html` in a browser, or run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy
1. Create a public GitHub repository, e.g. `cynbit-careers-role-finder`.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md` and `TECHNICAL_REPORT.md` to the repository root.
3. In GitHub, open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Wait for the Pages deployment and copy the published URL.

Alternative: import the GitHub repository into Netlify and deploy with no build command and publish directory `.`.

## Suggested clean commit history
1. `chore: initialize careers role finder prototype`
2. `feat: add searchable and filterable role listings`
3. `feat: add role detail modal and enquiry action`
4. `style: add responsive layout and accessibility refinements`
5. `docs: add technical report and deployment guide`

## Important scope note
This is an independent front-end prototype, not an official Cynbit release. Role names and categories are based on publicly listed roles observed on the Cynbit careers page. Verify live openings, role requirements and application routes on the official site before applying. The email CTA is an enquiry prototype and does not submit an application to an ATS.
