# Live Demo Guide: Invoice GST Calculator

Use this guide during the live demos before **Section 3**, **Section 8**, and **Section 9**.

---

## Demo 1 (Before Section 3 — Python & Web)
1. Open your terminal inside `demo/`.
2. Open `demo/gst_calculator.py` in VS Code (increase font size to 20pt+ for the projector).
3. Run:
   ```bash
   python gst_calculator.py
   ```
4. Enter `10000` and `18` (or any rate an attendee calls out).
5. Open `demo/web/index.html` in Chrome/Edge to show the same math running in a browser.

---

## Demo 2 (Before Section 8 — Git & GitHub)
1. Show `demo/.gitignore` and explain why `.env` and `*.xlsx` are listed.
2. Initialize Git and make the first commit:
   ```bash
   cd demo
   git init
   git add .
   git commit -m "Add GST calculator CLI and web app"
   ```
3. Create a **private** repository named `gst-calculator` on GitHub.
4. Connect and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/gst-calculator.git
   git push -u origin main
   ```
5. Refresh GitHub in the browser to show the commit message and files.

---

## Demo 3 (Before Section 9 — Vercel Deployment)
1. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your `gst-calculator` GitHub repository.
3. Under **Root Directory**, select `web` (where `index.html` lives).
4. Click **Deploy** and watch the build logs.
5. Open the live `https://...vercel.app` URL and test a calculation on your phone or projector!
