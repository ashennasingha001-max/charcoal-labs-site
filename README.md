# Charcoal Labs – Official Website

React + Vite single-page site for Charcoal Labs.

## Run locally (VS Code terminal)

```bash
npm install
npm run dev
```

Open the URL Vite shows (usually http://localhost:5173).

## Edit content

All business details live in **`src/data.js`**:

- `CONTACT` – WhatsApp number, email, location, Facebook and LinkedIn page links
- `SERVICES` – service cards
- `WORK` – portfolio (first item is the featured client project)
- `PROCESS`, `INDUSTRIES`, `STACK`

Portfolio images are in `public/work/`.

## Deploy to Netlify (free)

1. Push this folder to a new GitHub repo (e.g. `charcoal-labs-site`).
2. Netlify → **Add new site → Import an existing project** → choose the repo.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
4. **Site configuration → Change site name** → `charcoallabs` (gives `charcoallabs.netlify.app` if free).

Later, add a custom domain under **Domain management**.
