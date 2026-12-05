# The AdLaw Compendium — Admin Dashboard Guide

This guide explains how to manage every part of **The AdLaw Compendium** website from the admin dashboard without writing any code.

---

## 1. Logging In
- **Admin URL:** `https://adlaw-next.vercel.app/admin` (or `http://localhost:3000/admin` locally)
- Log in with your **Email** and **Password**.
- Once logged in, you will see the **Admin Overview** at the top with live counts, quick-create buttons (`+ New Chapter`, `+ New Case Law`, `+ Write Article`), and a **View Live Website ↗** button.

---

## 2. Compendium Content

### Chapters (`/admin/collections/chapters`)
Manage all regulatory chapters (Chapters `01–22` are pre-loaded).
- **Chapter Title:** Main heading shown in the sidebar and chapter page.
- **Compendium Part (Section):** Choose which section it appears under (`Part I` to `Part V`).
- **Chapter Number:** Enter a number (e.g. `3` for Part I) or leave blank to auto-assign the next number.
- **Key Statutes & Guidelines:** Add statute tags shown under the title.
- **Regulatory Overview, Core Legal Mandates, Penalties & Enforcement, Practical Illustration:** Fill in the chapter content.
- **Linked Case Laws & Linked Articles:** Pick related Case Laws and Articles from searchable dropdowns—they appear automatically under the chapter's tabs.
- **Right Sidebar (URL Slug & SEO):** Leave **URL Slug** blank to auto-generate a clean web link from the title. Optionally customize **SEO Meta Title** and **SEO Meta Description** for Google.

### Case Laws (`/admin/collections/case-laws`)
Manage Supreme Court, High Court, CCPA, and regulatory orders.
- Fill in **Title**, **Citation**, **Forum / Authority**, **Status**, **Linked Chapters** (dropdown), **Key Penalty**, **Core Legal Holding**, and **Practical Notes**.
- Every case law gets its own SEO-friendly page at `/case-laws/<slug>`.

---

## 3. Editorial

### Articles (`/admin/collections/articles`)
Publish blogs, expert commentary, and policy briefs.
- **Featured Lead Article:** Check this box to highlight the article at the top of the **Blogs & Articles** page.
- **Cover Image (Optional):** Upload a banner image for the article and social previews.
- **Article Content (Rich Text Editor):** Format headings, bold text, bullet lists, and links.
- **Downloadable PDF Brief (Optional):** Attach a PDF for visitors to download.
- **Linked Chapter:** Select a related chapter from the dropdown.

---

## 4. Stakeholder Hub

### Forum Threads (`/admin/collections/forum-threads`) — *Moderation*
- When visitors submit a question on the website, it arrives with Status **`Pending Review`** (hidden from public view).
- Open the question in `/admin`, review or add an official reply under **Replies**, and change **Status** (right sidebar) to **`Published (Visible)`** to make it live.

### Poll Options (`/admin/collections/poll-options`)
- Edit the poll choices or reset/adjust vote counts for the live community poll.

### Feedback Submissions (`/admin/collections/feedback-submissions`)
- View all **Edition 2.0 Feedback** messages submitted by visitors on the website.

### Team Members (`/admin/collections/team-members`)
- Add, edit, or reorder the **Editorial Team & Directory** cards shown in the Stakeholder Hub (use **Highlight Card** for teal callout boxes like the ASCI Secretariat).

---

## 5. System & Global Settings

### Site & Homepage Settings (`/admin/globals/site-settings`)
Edit site-wide content organized into 6 tabs:
1. **Hero & Metrics:** Homepage headline, quote, description, **2026 Regulatory Pulse** bullets, and the 4 **Key Metrics** cards.
2. **3-Layer Architecture:** Edit the 3 interactive architecture cards, topic pills, and example triggers.
3. **Forewords:** Edit leadership forewords (initials, name, role, preview quote, and full popup paragraphs).
4. **Directory Footer:** Edit the "Other Contributors" and "Offices" bar in the Stakeholder Directory.
5. **Compliance Toolkit:** Edit the **10-Point Claims Substantiation Checklist** items and **ASCI Technical Minimums**.
6. **SEO & Footer:** Upload a default **Social Share (OG) Image** (1200×630px) and edit the **Footer Legal Disclaimer**.

### Users & Roles (`/admin/collections/users`)
- **Admin:** Full access (can manage users, delete items, and edit all settings).
- **Editor:** Can create/edit Chapters, Case Laws, Articles, Team, Forum Moderation, and Site Settings (cannot delete items or manage users).
- **Contributor:** Can create/edit Articles and Case Laws only.
