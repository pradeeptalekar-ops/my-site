# Prioritised Fix List
## Panel consensus — ranked by launch impact

---

## P0 — Launch Blockers
*Do not share this URL until these are fixed.*

---

**P0-1 · Testimonials: remove or replace**
- **Issue:** Three placeholder cards in a section labelled "The evidence speaks first." Placeholder copy describes what a testimonial should say, in brackets. Actively destroys conversion at the most critical point in the funnel.
- **Fix:** Either (a) remove the testimonials section entirely and delete the "Clients" nav link, or (b) replace with at least one real quote from a named person at a real organisation. One real testimonial beats three placeholders by every metric.
- **Flagged by:** All five panellists. Unanimous.

---

**P0-2 · Name inconsistency across the page**
- **Issue:** Logo SVG says one name. Page `<title>`, meta description, nav `aria-label`, and footer say another. The email placeholder in the contact form contains a personal gmail address tied to the wrong name.
- **Fix:** Decide the correct name. Apply it consistently to: `<title>`, `<meta name="description">`, `aria-label` on nav brand, SVG wordmark text, footer, and form placeholder. Replace personal gmail with a professional email address.
- **Flagged by:** Shreya, Marcus, Meera, Rohit.

---

**P0-3 · Contact form sends nothing**
- **Issue:** Form submission triggers a 900ms `setTimeout` then shows a fake success message. No data is sent anywhere. The primary conversion mechanism on the site is non-functional.
- **Fix:** Wire to a real endpoint. Options in order of effort: (a) Formspree free tier — add `action="https://formspree.io/f/[your-id]"` to the form; (b) Netlify Forms — add `netlify` attribute; (c) `mailto:` fallback as minimum. Remove the fake timeout. Add a real response expectation ("I respond within 48 hours").
- **Flagged by:** Ankit, Marcus, Rohit.

---

**P0-4 · "Clients" nav link points to placeholder content**
- **Issue:** Nav item "Clients" anchors to the testimonials section. Any visitor who clicks it — and many will, it's the social proof section — arrives at three bracketed placeholder cards. This is the worst possible introduction to social proof.
- **Fix:** If testimonials are replaced → keep the link, rename to "Clients" or "Testimonials." If testimonials are removed → remove this nav item.
- **Flagged by:** Marcus, Meera, Ankit.

---

## P1 — Fix Before First Client Conversation
*Not launch blockers, but will cost you credibility with the right audience.*

---

**P1-1 · Add a last name**
- **Issue:** The brand currently presents as a single first name. Senior B2B clients cannot recommend, introduce, or search for a person by first name alone. This is a trust and findability gap.
- **Fix:** Add last name to the nav logo wordmark, page title, footer, and meta. Update the SVG accordingly.
- **Flagged by:** Meera, Rohit, Shreya.

---

**P1-2 · Add LinkedIn link**
- **Issue:** There is no external identity verification. A visitor who wants to validate credentials before reaching out has no obvious path. If they can't find the person on LinkedIn in 30 seconds, they move on.
- **Fix:** Add LinkedIn URL to the contact section (alongside or replacing the placeholder email link). Consider adding it to the footer.
- **Flagged by:** Meera, Rohit, Ankit.

---

**P1-3 · Add Open Graph meta tags**
- **Issue:** When this URL is shared on LinkedIn — the primary distribution channel for this audience — it renders as a blank link with no image, no title, no description. This is a major miss for a site targeting professionals who live on LinkedIn.
- **Fix:** Add to `<head>`:
  ```html
  <meta property="og:title" content="[Name] — Transformation Execution">
  <meta property="og:description" content="Independent advisor for senior technology leaders navigating complex transformation programs.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://[yourdomain].com">
  <meta property="og:image" content="https://[yourdomain].com/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  ```
  Create a simple 1200×630 OG image (logo on dark background).
- **Flagged by:** Ankit.

---

**P1-4 · Fix hero `<br>` tags**
- **Issue:** Manual line breaks in the `<h1>` create unintended word isolation on mobile (375px). "never" and "the strategy." appear on their own lines at small viewports.
- **Fix:** Remove all `<br>` tags from the headline. Let the text reflow naturally. The headline is strong enough without controlled breaks, and natural reflow works correctly at all viewport sizes.
- **Flagged by:** Marcus.

---

**P1-5 · Correct "Years in practice" stat**
- **Issue:** "20+ Years in practice" implies 20+ years as an independent consultant. This is misleading — the career has been in corporate leadership until recently.
- **Fix:** Change to "Years of industry experience" or "Years in technology leadership."
- **Flagged by:** Marcus, Rohit.

---

**P1-6 · Remove or replace the "1 Focus" stat**
- **Issue:** The stats bar reads `20+ / 200+ / 3 / 1`. The first three are real data points. "1 Focus" is a design trick. It breaks the pattern and feels empty.
- **Fix:** Replace with a real credential: "6 years" (leading the same organisation), or a program scale indicator ("$Xm in programs delivered"), or simply remove the fourth stat and run three.
- **Flagged by:** Marcus, Ankit.

---

**P1-7 · Add a response time commitment to the contact form**
- **Issue:** After submission, the visitor has no expectation of when they'll hear back. For an audience with urgent programs, ambiguity here costs enquiries.
- **Fix:** Add below the form: *"I respond to all enquiries within 48 hours."* Or similar. One sentence.
- **Flagged by:** Meera, Ankit.

---

**P1-8 · About section adds nothing beyond the hero**
- **Issue:** The first two paragraphs of About repeat the vendor → enterprise career story already told in the hero. A visitor who has read the hero will feel they're re-reading it.
- **Fix:** Start the About body with what comes *after* the dual-side career — what it led to, what was understood, the moment the decision to go independent was made. The hero earns the right to speak; the About should go deeper, not wider.
- **Flagged by:** Shreya, Meera, Ankit.

---

## P2 — Nice to Have
*Meaningful improvements, not urgent.*

---

**P2-1 · Photo**
- A considered portrait — dark background, natural — significantly increases trust with the target audience and prevents the site from reading as faceless. Needs design integration, not just insertion.

**P2-2 · One anonymised case fragment**
- A single sentence in the services or about section: "A technology program stalled for eight months shipped within a quarter." Confidential and anonymised. This is stronger than any testimonial structure at this stage.

**P2-3 · Escape key closes mobile nav**
- Currently only nav link clicks close the mobile drawer. Add `document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); })`.

**P2-4 · Stronger focus states on form inputs**
- Current focus indication is a border colour change — subtle on mobile. Add `box-shadow: 0 0 0 3px rgba(184,137,58,0.15)` on `:focus-within` for better accessibility.

**P2-5 · Engagement format paragraph**
- One short paragraph in the contact section or services intro that describes what an engagement looks like structurally: duration, format, level of access. Removes a question every serious prospect has.

**P2-6 · Schema.org Person markup**
- Adds structured data for search engines and AI assistants. A Person schema with name, url, jobTitle, and sameAs (LinkedIn) costs five lines of JSON-LD and improves how the site appears in search results.

**P2-7 · Fix title tag spacing**
- Current: `Pradeep— Transformation Execution` (no space before em dash)
- Correct: `[Name] — Transformation Execution`

---

## Summary table

| ID | Issue | Effort | Impact |
|---|---|---|---|
| P0-1 | Testimonials: remove or replace | Medium | Critical |
| P0-2 | Name inconsistency | Low | Critical |
| P0-3 | Contact form non-functional | Low–Medium | Critical |
| P0-4 | "Clients" nav → placeholder | Low | High |
| P1-1 | Add last name | Low | High |
| P1-2 | Add LinkedIn link | Low | High |
| P1-3 | OG meta tags | Low | High |
| P1-4 | Fix hero `<br>` tags | Low | Medium |
| P1-5 | Correct "Years in practice" | Low | Medium |
| P1-6 | Replace "1 Focus" stat | Low | Medium |
| P1-7 | Response time commitment | Low | Medium |
| P1-8 | About section differentiation | Medium | Medium |
| P2-1 | Photo | High | High |
| P2-2 | Case fragment | Low | High |
| P2-3 | Escape key for mobile nav | Low | Low |
| P2-4 | Focus states on form | Low | Low |
| P2-5 | Engagement format text | Low | Medium |
| P2-6 | Schema.org markup | Low | Medium |
| P2-7 | Title tag spacing | Low | Low |

---

*P0 fixes: ~2–3 hours. P1 fixes: ~4–6 hours. P2 fixes: 1–2 days.*
*The site is ready to launch the day P0 and P1 are complete.*
