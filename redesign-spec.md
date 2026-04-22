# InfraSingularity — Website Redesign Spec

**Positioning:** Trust-first institutional staking provider + future-facing agent infrastructure platform.
**Primary product:** Institutional Staking (NaaS). **Secondary:** Infrastructure Platform. **Horizon:** Agentic Infrastructure.

---

## 1. Design System

### Visual Language
- **Theme:** Dark-first. Deep near-black canvas (`#07080B`), not pure black — allows gradients to breathe.
- **Accent:** Single cool signature hue + one warm highlight for agentic/future sections (differentiates "now" from "next").
- **Gradients:** Subtle linear washes + radial spotlights. No rainbow. Keep them behind content, not on it.
- **Grid:** Faint dotted/line grid as background texture (already a brand signal in current site — preserve).
- **Motion:** Quiet. Elements settle into place, don't perform. Never animate on every scroll tick.

### Tokens
```
--bg-canvas:        #07080B
--bg-elevated:      #0E1014
--bg-card:          #121419
--border-subtle:    rgba(255,255,255,0.06)
--border-strong:    rgba(255,255,255,0.12)

--text-primary:     #F5F6F8
--text-secondary:   #9CA3AF
--text-muted:       #5B6472

--accent-primary:   #6EE7FF   /* cool cyan — infra, now */
--accent-agentic:   #FF7A59   /* warm coral — agentic, next */
--accent-trust:     #22C55E   /* uptime/status green — used sparingly */

--radius-card:      16px
--radius-pill:      999px

--font-display:     "Space Grotesk", ui-sans-serif
--font-body:        "Inter", ui-sans-serif
--font-mono:        "JetBrains Mono", ui-monospace
```

### Typography Scale
- Display (hero): 64–80px, tight tracking, 1.05 line-height
- H2 (section): 40–48px
- H3 (card title): 20–22px
- Body: 16–17px, 1.6 line-height
- Eyebrow/label: 12–13px, uppercase, tracked +0.1em, muted

---

## 2. Page Architecture

```
/                      Landing (this spec)
/staking               Institutional Staking product page
/infrastructure        Infra Platform overview
/infrastructure/validator
/infrastructure/node-as-a-service
/infrastructure/rpc
/infrastructure/clusters
/agentic               Agentic Infrastructure (marketing + waitlist)
/networks              All supported networks
/careers               (exists)
/contact
```

Landing stays focused on conversion. Product depth lives on sub-pages.

---

## 3. Landing Page — Section by Section

### §1. Hero

**Layout:** Full-viewport. Centered copy, max-width 920px. Background: animated star/grid field + radial glow behind headline.

**Copy**
- Eyebrow: `CANTON NAAS PROVIDER · TOP 10 ON SYMBIOTIC BY AUM · 50+ MAINNET PROTOCOLS`
- H1: **Institutional Staking & Agent-Ready Infrastructure for Web3**
- Sub: Secure validator operations, high-performance RPC, and programmable infrastructure for the next generation of autonomous agents.
- Primary CTA: `Start Staking →`
- Secondary CTA: `Explore Infrastructure`
- Partner strip below: Circle Alliance Partner · Canton · Symbiotic · Aztec · EigenLayer (monochrome logos, single row)

**Animation (GSAP)**
- H1 splits into words, stagger-fade-up 40ms each on load.
- Radial glow scales from 0.9→1 with 1200ms ease-out.
- Grid background: slow parallax on mouse move (max 8px translate, `quickTo`).
- CTAs: subtle magnetic hover (translate toward cursor within 6px).

### §2. Trust Strip (Social Proof)

**Layout:** Horizontal 4-stat band, separator lines between, full-bleed on dark elevated panel.

**Copy / Metrics**
| Metric | Value |
|---|---|
| Validator Uptime | **99.99%** |
| Networks Supported | **50+** |
| Validators Operated | **[live count]** |
| Assets Staked | **$[TVL]** |

Under strip: compact logo row — "Securing stake across" + network logos (Canton, Symbiotic, EigenLayer, Aztec, Starknet, Avail, Babylon, Eigenda, Mezo, Sunrise).

**Animation**
- Numbers count up via GSAP `ScrollTrigger` on entry (once, not re-triggered).
- Logo row: infinite horizontal marquee, pause on hover.

### §3. Institutional Staking (Primary)

**Eyebrow:** `PRIMARY PRODUCT`
**H2:** Institutional Staking Infrastructure
**Sub:** Run validators at institutional scale without giving up governance, security, or control.

**Layout:** 2-column. Left: copy + 5 capability rows with thin icons. Right: product visual — a stylized dashboard card showing validator health, slashing protection status, payout timeline. Sticky on desktop scroll.

**Capability rows** (icon · title · one-line):
1. **Validator Operations** — Multi-region, HA validator clusters with automatic failover.
2. **Slashing Protection** — Double-sign prevention, key isolation, monitored 24/7.
3. **You Keep Governance** — Your keys, your votes. We never custody or vote on your behalf.
4. **Reporting & Analytics** — Real-time rewards, performance, and tax-ready exports.
5. **Enterprise Security** — SOC2-aligned operations, HSM-backed keys, audited infrastructure.

**CTAs:** `Talk to our staking team →` · `Read the security brief`

### §4. Infrastructure Platform (Productized)

**Eyebrow:** `INFRASTRUCTURE PLATFORM`
**H2:** Modular infrastructure, production-ready.
**Sub:** Four products. One operations team. Deploy what you need, scale when you need it.

**Layout:** 2×2 card grid. Each card = product tile with accent icon, title, 3 bullet features, and `Learn more →`. Cards have subtle border-glow on hover, tilt 2° on pointer-move (GSAP, disable on `prefers-reduced-motion`).

**Cards**

1. **Validator Infrastructure**
   - Run validators across 50+ networks
   - 99.99% uptime SLAs with automated failover
   - Bare-metal, multi-region deployments

2. **Node-as-a-Service**
   - Managed full nodes, no ops overhead
   - Multi-chain from one control plane
   - Dedicated or shared, your call

3. **RPC Infrastructure**
   - Low-latency endpoints, globally edge-cached
   - Dedicated throughput tiers or shared pools
   - WebSocket, archive, and trace support

4. **Dedicated Clusters**
   - Multi-region, auto-scaling deployments
   - Private networking, custom SLAs
   - For teams that can't share a neighbor

### §5. Agentic Infrastructure (Highlight / Future)

**Visual treatment:** Section uses the warm `--accent-agentic` hue. Different enough to signal "this is new" without breaking the site.

**Eyebrow:** `NEW · AGENTIC INFRASTRUCTURE`
**H2:** Built for AI agents, not just applications.
**Sub:** Agents don't use dashboards. They need infrastructure that's callable, metered, and settles on-chain in one step.

**Layout:** 3 product blocks stacked, each a full-width row alternating image-left / image-right. Centerpiece: an animated flow diagram.

**Product Blocks**

1. **Agentic RPC**
   Agents call intent-level endpoints. We handle nonce management, gas pricing, retry logic, and chain selection.
   `[Badge: Available in private beta]`

2. **Agent Payments API**
   Pay-per-request infrastructure. Agents settle microtransactions per execution — no invoices, no credentials, no plan tiers.
   `[Badge: Coming soon]`

3. **Agent-to-Agent Execution**
   A coordination layer for autonomous agents to transact with each other. Discovery, signing, settlement.
   `[Badge: Research]`

**Demo Visual — Agentic Flow**

Horizontal SVG diagram, animated on scroll-in:
```
[Agent] ──request──▶ [Agentic RPC] ──sign──▶ [Payment] ──settle──▶ [On-chain tx]
```
Animation:
- Pulse traveling along the path (GSAP `MotionPathPlugin`, looped).
- Each node glows when the pulse arrives, then dims.
- On hover over any node, show a small tooltip card with that stage's detail.

CTA: `Join the agentic infrastructure waitlist →` (opens inline form, no page jump)

### §6. Built For (ICP Segmentation)

**H2:** Built for the teams shaping Web3 infrastructure.

**Layout:** 3-column card set, equal weight. Each card: icon, audience name, 2-line problem statement, 3 outcome bullets, CTA.

1. **Institutions** *(Funds, DAOs, Treasuries)*
   You need uptime, auditable reporting, and a partner who won't touch your governance rights.
   - Slashing-insured validator ops
   - Board-ready performance reports
   - Direct line to a named account team
   → `Talk to us`

2. **Protocols** *(L1s, L2s, AVSs)*
   You need a validator partner that can go from testnet to mainnet without a migration.
   - Testnet-to-mainnet continuity
   - Genesis-set eligible
   - Dedicated protocol engineering support
   → `Partner with us`

3. **Developers & AI Builders**
   You need RPC that doesn't rate-limit and infra your agents can call directly.
   - High-throughput RPC, pay-as-you-go
   - Agentic RPC early access
   - SDKs and drop-in endpoints
   → `Start building`

### §7. Final CTA

**Layout:** Full-bleed dark panel, center-aligned, 3 stacked CTAs OR tri-column depending on viewport.

**H2:** Ready when you are.
**Sub:** Whichever side of the stack you're on, we'll meet you there.

- `Talk to Us` (sales — institutional)
- `Start Staking` (self-serve onboarding)
- `Start Building` (dev portal / API keys)

### §8. Footer

Keep minimal: logo, 4 nav columns (Product, Networks, Company, Resources), contact line, socials, legal. Fold in the existing `contact@infrasingularity.com`, Twitter, LinkedIn, Media Kit.

---

## 4. Component Breakdown (React + Tailwind)

```
src/
├─ app/
│  ├─ layout.tsx                 // fonts, theme, analytics
│  ├─ page.tsx                   // landing composition
│  ├─ staking/page.tsx
│  ├─ infrastructure/
│  │  ├─ page.tsx
│  │  ├─ validator/page.tsx
│  │  ├─ node-as-a-service/page.tsx
│  │  ├─ rpc/page.tsx
│  │  └─ clusters/page.tsx
│  ├─ agentic/page.tsx
│  └─ contact/page.tsx
├─ components/
│  ├─ layout/
│  │  ├─ Navbar.tsx
│  │  ├─ Footer.tsx
│  │  └─ Container.tsx
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ TrustStrip.tsx
│  │  ├─ InstitutionalStaking.tsx
│  │  ├─ InfraPlatform.tsx
│  │  ├─ AgenticInfra.tsx
│  │  ├─ BuiltFor.tsx
│  │  └─ FinalCTA.tsx
│  ├─ ui/
│  │  ├─ Button.tsx              // primary | secondary | ghost
│  │  ├─ Card.tsx                // with optional hover-tilt
│  │  ├─ Badge.tsx               // beta | coming-soon | research
│  │  ├─ Eyebrow.tsx
│  │  ├─ StatCounter.tsx         // GSAP count-up
│  │  ├─ LogoMarquee.tsx
│  │  └─ GradientGlow.tsx
│  ├─ viz/
│  │  ├─ GridBackground.tsx      // canvas/SVG grid + parallax
│  │  ├─ AgenticFlow.tsx         // SVG + GSAP MotionPath pulse
│  │  └─ ValidatorDashboardMock.tsx
│  └─ motion/
│     ├─ useGsapContext.ts
│     ├─ useMagneticHover.ts
│     ├─ useScrollReveal.ts
│     └─ useReducedMotion.ts
├─ content/
│  ├─ networks.ts                // logos, names, categories
│  ├─ metrics.ts                 // pulled from API or static
│  └─ copy.ts                    // all marketing copy centralized
└─ styles/
   ├─ globals.css
   └─ tokens.css                 // CSS custom props from design system
```

### Key Component Signatures

```tsx
<Hero
  eyebrow="Canton NaaS Provider · Top 10 on Symbiotic by AUM"
  headline="Institutional Staking & Agent-Ready Infrastructure for Web3"
  sub="Secure validator operations..."
  primaryCta={{ label: "Start Staking", href: "/staking" }}
  secondaryCta={{ label: "Explore Infrastructure", href: "/infrastructure" }}
/>

<TrustStrip metrics={[...]} logos={networks} />

<InfraPlatform products={[
  { slug: "validator", title: "Validator Infrastructure", bullets: [...] },
  ...
]} />

<AgenticInfra blocks={[...]} flowDiagram={<AgenticFlow />} />
```

---

## 5. GSAP Animation Spec

### Global rules
- Wrap all animations in `gsap.context()` scoped to the component's ref — lets React unmount cleanly.
- Respect `prefers-reduced-motion`: hook returns a boolean, animations short-circuit to the end state.
- Use `ScrollTrigger` with `once: true` for entrance animations. Never loop on scroll direction.
- Throttle pointer-tracked animations with `gsap.quickTo()` — not per-frame tweens.

### Per-section
| Section | Animation | Trigger |
|---|---|---|
| Hero headline | Word-split, stagger fade-up 40ms, 600ms each | onMount |
| Hero glow | Scale 0.9→1, opacity 0→1, 1200ms ease-out | onMount |
| Hero grid | Parallax mouse-track, 8px max | pointermove |
| Trust stats | Count-up from 0, 1500ms, ease: `power2.out` | ScrollTrigger once |
| Logo marquee | Infinite x-translate, 40s linear, pause on hover | onMount |
| Infra cards | Fade-up + 3D tilt on hover (rotY ±3°, rotX ±2°) | ScrollTrigger + pointermove |
| Agentic flow | MotionPath pulse along SVG, 2.4s loop; node glow on arrival | Enters viewport |
| CTA section | Border sheen sweep every 6s | idle |

### Install
```
npm i gsap
# ScrollTrigger and MotionPathPlugin are free and included.
```

Register once in a client `providers.tsx`:
```tsx
'use client';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
```

---

## 6. Copy Principles (enforced)

**Ban list** (strike on sight): scalable, robust, cutting-edge, next-gen, revolutionary, seamless, world-class, powerful, leverage, unlock potential.

**Replace with outcomes**:
| ❌ Don't say | ✅ Say |
|---|---|
| Scalable infrastructure | Handles your peak load without throttling |
| Robust validator operations | Zero slashing incidents across 50+ networks |
| Cutting-edge RPC | 40ms median response from 12 regions |
| Seamless onboarding | Signed and staking in under an hour |

**Voice:** confident, specific, quantified. One idea per sentence. Second person ("you").

---

## 7. Conversion Improvements

1. **Single primary CTA per section.** Current site has visual density with no clear next action. Every section should have one obvious click.
2. **Surface uptime + AUM rank in the hero.** You already have proof points — use them where the eye lands first.
3. **Inline waitlist for agentic.** Don't send people to a contact form; capture email in-place. Remove friction for the audience most likely to bounce.
4. **Named segments over generic features.** "Built for funds / protocols / AI builders" converts better than "enterprise-grade solutions."
5. **Add a `/status` link in the nav** — public status page reinforces trust for institutional buyers (cheap to build, high signal).
6. **Remove the infinite feature grid.** The current "Infrastructure" section showing 40+ logos looks impressive but hurts scanability. Keep 8–10 hero logos; link to `/networks` for the full list.
7. **Sticky "Talk to us" button** on scroll past hero (bottom-right). Institutional buyers are 1:1 sales.

---

## 8. Recommended Tech Stack

- **Framework:** Next.js 15 (App Router) — good for marketing SEO + future `/docs` section.
- **Styling:** Tailwind CSS v4 with CSS custom props from `tokens.css`.
- **Motion:** GSAP + ScrollTrigger + MotionPath (skills already installed).
- **Icons:** Lucide or custom SVG set (avoid Font Awesome).
- **Fonts:** Space Grotesk (display) + Inter (body) + JetBrains Mono (code/metrics) via `next/font`.
- **CMS (optional):** Keep copy in `src/content/copy.ts` for now; migrate to Sanity only if non-devs start editing.
- **Analytics:** Plausible or PostHog. Track CTA clicks by section.
- **Forms:** Resend + a simple `/api/contact` route. Waitlist → Loops or Notion via webhook.

---

## 9. Build Order (suggested sprints)

**Sprint 1 — Foundation (3–4d)**
- Next.js scaffold, tokens, Navbar, Footer, Container, Button, Card.
- Hero + TrustStrip + FinalCTA (enough to ship a v0).

**Sprint 2 — Products (3–4d)**
- InstitutionalStaking, InfraPlatform, BuiltFor.
- Sub-pages skeletons (`/staking`, 4× infra).

**Sprint 3 — Agentic + Motion polish (3d)**
- AgenticInfra section + AgenticFlow SVG + waitlist form.
- GSAP pass across all sections.
- Reduced-motion audit.

**Sprint 4 — Launch (2d)**
- SEO (metadata, OG images, sitemap).
- Analytics events.
- Lighthouse pass (target ≥95 all categories).
