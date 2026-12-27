# Class Plan: "From Code to the World: How Software Really Works"

**Presenter:** Tech Lead, CA Firm  
**Audience:** Chartered Accountancy professionals and staff (zero coding background; fluent in Excel, Tally, invoices, GST, audits)  
**Total Duration:** 180 minutes (52 slides)  
**Running Story:** Simple Invoice GST Calculator (user enters amount & tax rate → Python → Web page → Back end → GitHub → Vercel). No hardcoded current tax rates.

---

## Design & Technical Architecture
- **Stage:** Fixed `1920×1080` canvas scaled uniformly to viewport (`viewport-base.css`), dark warm charcoal (`#121110`) with warm amber (`#F59E0B`), cream (`#FBF7F0`), sage (`#34D399`), and sky (`#38BDF8`) accents.
- **Typography:** Local `.woff2` fonts (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`). Body text `>= 28px` on stage.
- **Consistent Cast (SVG characters):**
  1. Code File (paper character)
  2. Git (stamp & ledger)
  3. GitHub (warehouse)
  4. Vercel (shop-front builder)
  5. Server (kitchen)
  6. Browser (customer's table)
  7. Database (filing room)
  8. API (waiter)
- **Journey Map Bar:** `Write > Run > Save > Store > Deploy > Visit` on every slide, lighting the active stage.
- **Controls:** `→`/`Space` step animations then advance slide; `←` previous; `R` replay current animation; `S` skip to end of animation; `O` overview; `N` presenter notes window with timer.

---

## Slide-by-Slide Outline (52 Slides, 180 Minutes)

### Section 1: Why Should a CA Firm Care? (10 min | Slides 1–4)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 1 | From Code to the World | 0:00 | Title slide + cast preview |
| 2 | Software Runs Your Desk | 0:02 | Tally, Excel, GST portal, banking |
| 3 | The Invisible Pipeline | 0:05 | Overview of our 6-step journey map |
| 4 | Our Project: GST Calculator | 0:08 | Running story intro (amount + rate) |

### Section 2: What Is Code? (25 min | Slides 5–11)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 5 | Code Is an Audit Checklist | 0:10 | Step-by-step instructions analogy |
| 6 | Files & Folders: Digital Cabinets | 0:14 | `.py`, `.html`, `.xlsx` comparison |
| 7 | RAM vs Disk: Desk vs Filing Room | 0:18 | Working memory vs permanent storage |
| 8 | Interpreter vs Compiler | 0:22 | Live translator vs pre-translated book |
| 9 | Signature Animation 1: Code's Life | 0:26 | **Stepped GSAP:** type → file → disk → RAM → interpreter → output |
| 10 | Terminal vs Code Editor | 0:31 | Calculator command prompt vs Word/Excel |
| 11 | Section 2 Quick Check | 0:33 | **2-question interactive quiz** |

### Section 3: Languages & Python (25 min | Slides 12–19)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 12 | Live Demo Checklist: Python & Web | 0:35 | **Presenter checklist** before Section 3 demo |
| 13 | One Job Per Language | 0:38 | HTML, CSS, JS, Python, Java, SQL |
| 14 | Python = Excel Without Clicking | 0:42 | Variables, `if`, loops, functions mapped to Excel |
| 15 | Libraries: Ready-Made Ledgers | 0:47 | `pandas` & `openpyxl` for CA spreadsheets |
| 16 | Simulated Python Playground | 0:50 | **Interactive preset runner** (clearly labelled simulation) |
| 17 | Try It: Invoice GST Calculator | 0:54 | **Working interactive GST calculator** in browser |
| 18 | 3D Flashcards: Code Jargon | 0:57 | **Interactive 3D flip cards** |
| 19 | Section 3 Quick Check | 0:58 | **2-question interactive quiz** |

### Section 4: Front End, Back End, Database, API (30 min | Slides 20–26)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 20 | The Three-Part Shop | 1:00 | Browser (table), Server (kitchen), DB (filing room) |
| 21 | Meet the Waiter: The API | 1:06 | Request & response without entering the kitchen |
| 22 | Signature Animation 2: The Restaurant | 1:11 | **Stepped GSAP:** Customer → Menu → Waiter → Kitchen → Pantry & back |
| 23 | Why Split Front & Back? | 1:18 | Security, tax logic privacy, multi-device |
| 24 | Sort the Roles (Activity) | 1:22 | **Drag-and-drop** into Front end / Back end / Database |
| 25 | Our Calculator's Full Round Trip | 1:26 | Amount + rate → API → Python → Invoice saved |
| 26 | Section 4 Quick Check | 1:28 | **2-question interactive quiz** |

### Section 5: BREAK (10 min | Slide 27)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 27 | Tea & Stretch Break | 1:30 | **10:00 countdown timer** (Start / Pause / Reset) |

### Section 6: Servers & The Internet (20 min | Slides 28–33)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 28 | What Is a Server? | 1:40 | Just a computer running 24/7 in a rack |
| 29 | IP Address & Domain Name | 1:44 | Phone number vs saved contact name |
| 30 | Signature Animation 3: Address Lookup | 1:48 | **Stepped GSAP:** Browser → DNS phone book → IP → Server → Page returns |
| 31 | HTTPS: The Sealed Envelope | 1:53 | Padlock encryption for client invoices |
| 32 | Local vs Cloud | 1:56 | Your laptop (`localhost`) vs rented cloud kitchen |
| 33 | Section 6 Quick Check | 1:58 | **2-question interactive quiz** |

### Section 7: Frameworks & Libraries (10 min | Slides 34–37)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 34 | Building Blocks, Not Raw Bricks | 2:00 | Library (tool) vs Framework (office template) |
| 35 | Front-End & Python Frameworks | 2:03 | React / Next.js, Flask, Django, FastAPI |
| 36 | Java & Node Frameworks | 2:06 | Spring Boot, Express — when each is used |
| 37 | Section 7 Quick Check | 2:08 | **2-question interactive quiz** |

### Section 8: Git & GitHub (20 min | Slides 38–44)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 38 | Live Demo Checklist: Git & GitHub | 2:10 | **Presenter checklist** before Section 8 demo |
| 39 | Git vs GitHub | 2:12 | Stamp & ledger on laptop vs online Warehouse |
| 40 | Signature Animation 4: The Warehouse | 2:15 | **Stepped GSAP:** Boxes on conveyor → commit stamp → labelled branch shelves |
| 41 | Signature Animation 5: Time Machine | 2:20 | **Stepped GSAP + clickable timeline:** click commit to inspect older version |
| 42 | Branches, Pull Requests & Merge | 2:24 | Safe draft audit copy → review → merge |
| 43 | Push, Pull & `.gitignore` | 2:27 | Syncing with warehouse & keeping secrets out |
| 44 | Section 8 Quick Check | 2:29 | **2-question interactive quiz** |

### Section 9: Vercel (10 min | Slides 45–48)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 45 | Live Demo Checklist: Vercel Deploy | 2:30 | **Presenter checklist** before Section 9 demo |
| 46 | Hosting vs Domain | 2:32 | Vercel builds & hosts; it is not a domain registrar |
| 47 | Signature Animation 6: Deploy Pipeline | 2:34 | **Stepped GSAP:** Push → Vercel picks box → build gears → shop front URL → dashboard |
| 48 | Main vs Preview, Logs & Domains | 2:38 | `main` = live site; other branches = preview URLs; custom domain |

### Section 10: Safety for a CA Firm (10 min | Slides 49–50)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 49 | Signature Animation 7: Secret Leak | 2:40 | **Stepped GSAP:** API key blocked by `.gitignore` guard (+ note: doesn't erase past commits) |
| 50 | CA Firm Cyber & AI Hygiene | 2:45 | Never upload PAN/client data, env vars, 2FA, private repos, verify AI output |

### Section 11: Recap & Final Quiz (10 min | Slides 51–52)
| # | Title | Target Min | Type / Interaction |
|---|-------|-----------|-------------------|
| 51 | Searchable Jargon Glossary | 2:50 | **Live search filter** across all terms |
| 52 | Final Recap & Mastery Quiz | 2:54 | Full 6-stage journey + **3-question final quiz** |
