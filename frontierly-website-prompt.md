# Website Build Prompt — Frontierly

Build a single-page, modern marketing website for **Frontierly**, an AI automation agency that helps local businesses save time and win more customers. The site should feel like a lean, credible tech studio — not a big flashy SaaS, not a generic agency template.

## Brand

- **Name:** Frontierly
- **Slogan:** "Frontierly — the tech you didn't know you needed."
- **Tone:** Direct, plain-spoken, benefit-first. Written for a busy local business owner, not a developer. Short sentences. No jargon, no buzzwords like "synergy" or "leverage."
- **Positioning:** A small, hands-on studio that installs practical AI systems for local businesses — not a faceless SaaS product.

## Visual system

- **Background:** White / off-white (`#FFFFFF` or `#FAFAFA`)
- **Accent color:** `#0D0D36` (deep navy-indigo) — used for the header/nav bar, primary buttons, key headlines or underlines, and icon accents. This is the exact color from the brand swatch.
- **Body text:** Near-black or dark gray (`#1A1A1A` / `#333333`) for readability on white
- **Supporting tone:** A soft tint of the navy (e.g. a pale blue-gray, ~10–15% opacity of `#0D0D36`) for section backgrounds or card fills, to break up the white without losing the minimal feel
- **Typography:** Clean modern sans-serif (Inter, General Sans, or similar). Bold, confident headline weight; regular body weight. Generous line height.
- **Overall style:** Minimal, lots of whitespace, modern tech aesthetic — closer to Linear/Stripe/Vercel than a typical local-business template. Not busy, not stock-photo-heavy. Prioritize clarity over decoration.

## Site structure (in order)

### 1. Header / nav
Sticky, `#0D0D36` background, white text/logo. Logo = "Frontierly" wordmark (no icon needed yet). Nav links: Services, Our Work, Contact. One CTA button on the right ("Book a call" or "Get Started") in white or a light accent, standing out against the navy bar.

### 2. Hero
- Headline: the slogan — "The tech you didn't know you needed."
- Subheadline: one or two sentences on what Frontierly actually does (plain language: "We build AI systems that answer your phones, respond to your reviews, and modernize your website — so you spend less time on busywork and more time running your business.")
- Primary CTA button ("Book a free consultation" or similar)
- Optional: a simple visual/animation motif reflecting the service (keep subtle, not cluttered)

### 3. Services (the core of the page — 3 cards/sections, equal visual weight)

Each service block needs: a name, a one-line "what it does," and 2–3 benefit bullets that make the value obvious at a glance. Use placeholder copy below — refine later.

**Website Remodel**
- What it does: We rebuild outdated business websites into fast, modern, mobile-friendly sites that turn visitors into calls and bookings.
- Benefits: Loads fast · Looks credible on every device · Built around one goal — getting the visitor to contact you

**AI Voice Agent**
- What it does: An AI receptionist that answers every call, 24/7 — books appointments, answers common questions, and never sends a lead to voicemail.
- Benefits: No missed calls, ever · Books jobs outside business hours · Sounds natural, not robotic

**Google Review Automation**
- What it does: Every review gets a thoughtful, on-brand reply within the hour instead of days — or never.
- Benefits: Faster replies help local search ranking · Consistent brand voice across every response · Takes the task off your plate entirely

### 4. Coming soon (small, low-emphasis section — a teaser, not a hard sell)
A short strip below the three core services: "What's next: custom automation for specific industries — like AI-powered document review and intake for law firms." Keep this visually quieter than the main three services (smaller text, muted color, maybe a "Coming Soon" tag). This is roadmap signaling, not a live offer yet.

### 5. Our Work / Case Study
Section title: something like "Recent Work" or "See the Difference."

Feature the first completed client project: a **before/after** comparison of their site redesign. Build this as an animated or interactive comparison:
- Either a **draggable slider** the visitor can drag left/right to reveal old vs. new site, or
- An **auto-looping crossfade/wipe** between the "Before" and "After" screenshots — matching the polish level of the animated call-flow demo already on the current landing page (smooth multi-second holds, soft fade/dissolve transitions, not abrupt cuts).

Label each side clearly ("Before" / "After"). Include a short caption placeholder for the client's industry and result (e.g., "[Placeholder: Local HVAC company — new site launched in X days]"). Leave image slots as placeholders for now — real screenshots to be swapped in later. Structure this section so more case studies can be added as cards/carousel entries as more clients come on.

### 6. Contact / footer
Simple closing CTA ("Ready to see what this looks like for your business?") with a button or contact form (name, business, email, message — or just a "Book a call" link, TBD). Footer: Frontierly wordmark, contact email placeholder, and space for social/legal links later.

## Copy guidelines
- Every service description should answer "what does this do for me" in the first sentence — no throat-clearing.
- Avoid technical terms (no "API," "pipeline," "LLM," etc.) — the audience is a business owner, not a developer.
- Keep sentences short. Bullets over paragraphs wherever possible.

## Technical notes
- Single-page scrolling site with anchor-linked nav.
- Fully responsive — mobile is likely how most prospects will first view this.
- Fast load, minimal JS beyond the case-study animation and any micro-interactions.
- Should be buildable as static HTML/CSS/JS (compatible with the existing Cloudflare Pages hosting) or as a React app — framework is flexible.
- Accessible contrast: confirm white-on-navy and navy-on-white both pass standard contrast checks.

## Content status
- **Final:** company name, slogan, accent color, three core services, section structure.
- **Placeholder for now (fill in later):** case study screenshots and result metric, testimonials, pricing/packages, contact form destination, footer legal links.

## Open questions to confirm before final build
- One-page scroll site, or separate pages per service?
- Show any pricing/packages, or keep it strictly "book a call" to qualify leads first?
- Slider-drag or auto-loop for the before/after animation — which fits the brand better?
- Any logo mark planned, or wordmark-only for now?
