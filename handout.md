# From Code to the World: Attendee Handout (2-Page Summary)

**Workshop:** How Software Really Works (for CA Professionals)  
**Our Running Project:** Invoice GST Calculator (`Write › Run › Save › Store › Deploy › Visit`)

---

## Page 1: The 8 Characters & Core Concepts

| Character | Tech Term | Plain-English CA Analogy |
|---|---|---|
| 📄 **Code File** | Source Code (`.py`, `.html`) | A plain-text audit checklist of exact steps. |
| 🪑 **Browser** | Front End | The customer's table & menu — what users see and click. |
| 🧑‍🍳 **API** | Application Programming Interface | The waiter carrying orders (`Request`) and dishes (`Response`). |
| 🍳 **Server** | Back End | The kitchen running 24/7 where tax math and security rules live. |
| 🗄️ **Database** | SQL / Postgres / SQLite | The locked filing room storing invoices and ledgers. |
| 🔖 **Git** | Version Control | The rubber stamp & register on your laptop tracking every commit. |
| 🏭 **GitHub** | Remote Repository | The online warehouse storing your code and branch shelves. |
| 🏪 **Vercel** | Hosting & Deployment | The shop-front builder that turns GitHub code into a live HTTPS URL. |

### Memory & Execution
- **Disk (SSD):** Your permanent filing cabinet (keeps files when power is off).
- **RAM:** Your active working desk (fast, clears when you restart).
- **Interpreter (Python, JS):** Live translator reading code line by line.
- **Compiler (Java, C++):** Translates the whole file before running.

### Python Mapped to Excel
- **Variable** (`amount = 10000`) → A named Excel cell.
- **If / Else** (`if amount > 50000:`) → `=IF(A1>50000, ...)`
- **Loop** (`for row in invoices:`) → Dragging a formula down 500 rows.
- **Function** (`def calc_gst(amt, rate):`) → `=SUM()` — write once, reuse anywhere.
- **Libraries (`pandas`, `openpyxl`)** → Ready-made add-ons for huge Excel reconciliations.

---

## Page 2: Internet, Git, Vercel & CA Firm Safety

### How a Website Loads
1. You type a **Domain Name** (contact name, e.g., `calc.firm.in`).
2. **DNS** (the internet's phone book) looks up the **IP Address** (phone number).
3. Your browser connects over **HTTPS** (sealed encrypted envelope) to the server.
4. **Localhost** = only on your laptop. **Cloud** = rented 24/7 server.

### Git & Vercel Workflow
- **Commit:** A stamped snapshot with a short message.
- **Branch:** A safe draft shelf (`gst-fix`) separate from `main`.
- **Pull Request (PR) & Merge:** Partner review before merging into `main`.
- **Push / Pull:** Upload commits to GitHub / download teammates' updates.
- **Vercel:** Not a domain registrar — it watches GitHub, builds your app, and gives you a live URL. Pushing to `main` updates the live site; other branches get preview URLs.

### 6 Golden Safety Rules for CA Firms
1. **Never upload client data** (PAN, GSTINs, bank statements) or passwords to GitHub or unapproved AI tools.
2. **Use `.gitignore`** to block `.env` secret files from entering GitHub — **note:** `.gitignore` does *not* remove secrets already committed in past history.
3. **Store API keys in Environment Variables** inside Vercel or server settings, never in code.
4. **Use Private Repositories & 2FA** on all firm GitHub and Vercel accounts.
5. **Watch for Phishing & Keep Backups:** Verify URLs before logging in; keep encrypted offline backups.
6. **Verify AI Coding Output:** AI is a fast junior assistant — always test every tax formula before client use.
