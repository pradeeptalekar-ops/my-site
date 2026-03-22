# Marcus Tan — Product Designer
## Independent Review

---

### Setup

I'm reviewing this as a designer who has shipped products for B2B SaaS, professional services, and enterprise software. My test: open on desktop, open on mobile (iPhone 14 simulation), navigate the full page, interact with the form. Here's what I found.

---

### Desktop: What works

- **Visual hierarchy is strong in the hero.** Eye travels: eyebrow → headline → body → verdict → CTA. The line break control on the headline is deliberate. Good.
- **The services Situation/Engagement/Outcome layout** is well-structured. Three columns (number, name, content) gives generous whitespace and reads cleanly at full width.
- **Scroll reveal animations** are smooth and non-distracting. The `cubic-bezier(0.22, 1, 0.36, 1)` easing is quality.
- **Nav frosted glass on scroll** — correctly implemented, doesn't interfere with content.
- **The grain overlay** adds texture without killing legibility. Right call.
- **Button hover states** — the fill-sweep transition is sharp and well-timed.

---

### Desktop: What's broken

**1. The hero `<br>` tags will break on non-standard viewports.**
The headline uses manual line breaks: `The gap between a well-designed<br>transformation program...`. At 1280px this reads as intended. At 1440px or 1100px, the line rhythm shifts. This is fragile. Remove the `<br>` tags and let the text reflow naturally. The headline is strong enough without forced breaks.

**2. The hero body copy is too long.**
Three paragraphs + verdict + CTA below the fold, plus a stats bar. A designer's rule: the CTA should be visible without scrolling on a standard 1080p display. It isn't. The third hero paragraph ("The organisations I work with...") is doing the job of a services intro — it belongs in the services section or the CTA band, not the hero.

**3. Stats bar: "1 Focus" is visually weak and semantically vague.**
`20+ / 200+ / 3 / 1` — the first three are real numbers with context. "1 Focus" is a design trick pretending to be a data point. It breaks the pattern. A visitor reads it and thinks: what focus? Remove it or replace with something real ("6 years" leading the same team, or "£Xm in programs delivered").

**4. "Years in practice" is wrong for someone who just went independent.**
The stat says "20+ Years in practice." "In practice" implies 20 years of independent consulting. That's a false impression. Should read "Years of industry experience" or similar. Small change, important distinction.

**5. About section: sticky left column fails on 960px–1100px breakpoint.**
At the 960px breakpoint, the grid collapses to single column and `position: sticky` is correctly set to `static`. But between 1000px–1100px, the sticky column is still active — and the About body copy isn't long enough to create a meaningful sticky scroll effect. The headline just sits there for a quarter-second then scrolls away. Either add more body copy, or pull the sticky breakpoint to 1200px.

**6. Mobile nav drawer has no close gesture / escape key support.**
The hamburger opens the overlay, but there's no `Escape` key listener and no close button inside the drawer. Mobile users who open it by accident have no obvious exit except clicking a nav link or finding the hamburger again.

**7. The contact form fields have no visible focus ring beyond background change.**
The `border: 1px solid transparent` → `border-color: var(--accent)` on focus is subtle, but on mobile with a virtual keyboard covering half the screen, users need a stronger visual cue that they're in the right field. Add a box-shadow glow on focus.

**8. Form submit is wired to a fake timeout.**
After 900ms it shows "Message received." Nothing goes anywhere. This is fine for a demo but absolutely cannot go live as-is. There is no warning to the user or to the developer that this is a no-op. It needs a real endpoint (Formspree, Netlify Forms, or a mailto fallback).

**9. The testimonials section has a nav link pointing to it ("Clients").**
This means visitors will navigate directly to three placeholder cards. If someone clicks "Clients" in the nav — which many will, it's the social proof section — they arrive at bracket text. This is not a minor oversight.

**10. Logo SVG text will not render in Cormorant Garamond on systems without it.**
The SVG wordmark uses `font-family="Georgia, 'Times New Roman', serif"` — a fallback stack, not the branded font. On systems where Georgia renders differently from expected, the wordmark baseline alignment may shift. Consider converting the wordmark to paths for production.

---

### Mobile: What's broken

**11. Hero `<br>` tags create odd single-word lines at 375px.**
"never" and "the strategy." end up isolated. This looks bad.

**12. Hero stats bar wraps to 2×2 grid at mobile.**
The CSS has `flex: 0 0 50%` for stats below 720px. This works technically but creates an awkward half-width "1 Focus" stat in the bottom-right with too much padding around it.

**13. The CTA band text is too large for mobile.**
`clamp(3rem, 6.5vw, 6.5rem)` for "If the program is stuck" renders at ~37px on a 375px screen. With the line-height, this pushes "let's talk." too far down the viewport. Consider tightening the mobile clamp.

---

### Marcus's verdict

Technically solid. The CSS is well-organised, the animations are tasteful, and the overall layout makes good choices. The problems are concentrated in: (a) hero copy length, (b) the mobile `<br>` tag issue, (c) the non-functional form, and (d) the placeholder testimonials creating a live broken state. Three of these four are fixable in under an hour.

**Score: 7/10** — technically it's an 8, editorially it's a 6.
