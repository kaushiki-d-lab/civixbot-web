# CivixBot — Web App

React.js (Vite) web version of CivixBot. Same flow as the mobile app — register/login, report a civic issue with a photo + description, and track ticket status — but runs in any browser.

## Design notes
- **Colors**: deep civic navy (`ink`), marigold amber accent (`amber`), warm paper background — a municipal/signage palette rather than a generic tech-startup one.
- **Type**: IBM Plex Sans for UI text, IBM Plex Mono for ticket IDs — the mono face gives ticket numbers (`TKT-XXXXXXXX`) a stamped, official feel.
- **Signature element**: the `.ticket-plate` badge — a debossed metal-plate look used everywhere a ticket ID appears, tying the UI directly to the backend's own ticket format.

## 1. Local setup
```bash
npm install
cp .env.example .env
# edit .env -> VITE_API_URL=http://localhost:5000  (while backend runs locally)
npm run dev
```
Opens at `http://localhost:5173`. Make sure your Flask backend (from the `backend/` folder) is running and CORS-enabled (it already is via `CORS(app)`).

## 2. Connect to your deployed backend
Once your Flask API is live (Render/Railway), set:
```
VITE_API_URL=https://your-backend-url.onrender.com
```
in `.env` for local use, or as an Environment Variable in Vercel for production (see below).

## 3. Deploy to Vercel
1. Push this folder to a GitHub repo.
2. Go to vercel.com → **New Project** → import the repo.
3. Framework preset: Vercel auto-detects **Vite** — leave build command as `npm run build` and output directory as `dist`.
4. Under **Environment Variables**, add:
   - `VITE_API_URL` = your live backend URL
5. Deploy. You'll get a live URL like `https://civixbot-web.vercel.app`.

`vercel.json` is already included so that direct links like `/dashboard` work on refresh (client-side routing rewrite).

## 4. Folder structure
```
src/
├── main.jsx              # app entry, router + auth provider
├── App.jsx                # route definitions
├── context/AuthContext.jsx
├── services/api.js        # all backend calls (axios)
├── components/
│   ├── Navbar.jsx
│   ├── StatusPill.jsx
│   └── ProtectedRoute.jsx
└── pages/
    ├── Login.jsx
    ├── Register.jsx
    ├── Chat.jsx            # complaint filing (photo + text + GPS)
    └── Dashboard.jsx        # ticket history
```
