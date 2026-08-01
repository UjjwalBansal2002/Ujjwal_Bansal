# Ujjwal Bansal — Portfolio

Personal portfolio site. Vanilla HTML/CSS/JS frontend, Express backend for the contact form.

## ⚠️ Security fix included

The previous version of this repo had a Gmail app password **hardcoded directly in `app.js`**,
committed to a public GitHub repo. This version reads it from environment variables instead.

**You still need to do this manually, once:**
1. Go to your Google Account → Security → **App Passwords** → revoke the old password
   (`efaxlqdrvfvhpxny`) immediately if you haven't already.
2. Generate a new app password.
3. Never commit it. Use `.env` locally (already in `.gitignore`) and set it as an environment
   variable on Render (see below).
4. Consider the old password compromised even after revoking — it was public.

## Local setup

```bash
npm install
cp .env.example .env
# edit .env with your real EMAIL_USER / EMAIL_PASS / EMAIL_TO
npm start
```

Visit `http://localhost:3000`.

## Deploying on Render

1. Push this repo to GitHub (make sure `.env` is NOT committed — check `.gitignore`).
2. In the Render dashboard, go to your service → **Environment**.
3. Add these environment variables:
   - `EMAIL_USER` — the Gmail address sending mail
   - `EMAIL_PASS` — your Gmail app password
   - `EMAIL_TO` — where you want messages delivered (can be the same as `EMAIL_USER`)
4. Redeploy. The contact form will not work until these are set — it'll fail gracefully with
   a clear error message instead of crashing.

## Structure

```
static/
  index.html       # all page content
  style.css        # design system + layout
  script.js        # nav, scroll reveal, phone animation, contact form
  profile.jpg       # about-section photo
  portfolio.png    # favicon
app.js             # Express server + /api/contact endpoint
```

## Updating content

Everything text-based (experience, projects, skills) lives directly in `static/index.html` —
no CMS, no build step. Edit and redeploy.

## Still to add

- A downloadable resume PDF, linked from the hero "Hire me" area (swap in a real link once you
  have one hosted — e.g. Google Drive, or drop a PDF into `static/` and link directly).
