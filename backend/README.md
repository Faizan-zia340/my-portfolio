# Portfolio Backend

Node.js + Express API for the portfolio's contact form. Submitted messages
are emailed straight to you via Nodemailer — no database involved.

## 1. Configure environment variables

```bash
cd backend
cp .env.example .env
```

Fill in `.env`:
- `CORS_ORIGIN` — your frontend URL(s), comma-separated
- `EMAIL_USER` / `EMAIL_PASS` / `NOTIFY_EMAIL` — see below

### Gmail App Password setup (required)

Gmail needs an **App Password**, not your normal Gmail password:
1. Turn on 2-Step Verification on your Google Account (Security settings) if it isn't already
2. Go to https://myaccount.google.com/apppasswords
3. Create a new app password (name it "Portfolio" or similar) — Google gives you a 16-character code
4. Put your Gmail address in `EMAIL_USER` and that 16-character code (no spaces) in `EMAIL_PASS`
5. `NOTIFY_EMAIL` is where the notification lands — leave it out to default to `EMAIL_USER`

## 2. Install & run locally

```bash
npm install
npm run dev     # http://localhost:5000
```

## 3. Deploy

Any Node host works — **Render** or **Railway** have simple free tiers:
1. Push this `backend/` folder as its own repo (or a subfolder of a monorepo)
2. Create a new Web Service, set the start command to `npm start`
3. Add the same environment variables from `.env`
4. Once deployed, set `NEXT_PUBLIC_API_URL` in the frontend's `.env.local` to the
   deployed backend URL, and add that same URL to `CORS_ORIGIN` here.

## API reference

| Method | Route         | Auth | Description                                |
|--------|---------------|------|---------------------------------------------|
| POST   | `/api/contact`| No   | Submit the contact form — emails you directly |
| GET    | `/api/health` | No   | Health check                                |
