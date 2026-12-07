# AlooSMP Web — Master Design System (`MASTER.md`)

> Single source of truth for **AlooSMP** (`play.aloosmp.fun` / `site.aloosmp.fun`) landing page typography, color tokens, spacing, motion, and accessible `shadcn/ui`-architecture components built in **100% standard CSS (no Tailwind)**.

---

## 1. Visual Direction & Philosophy

- **Aesthetic:** *Obsidian Command & Royal Cobalt* — high-contrast dark slate surfaces paired with AlooSMP's signature cobalt (`#1873d3` / `#1a6fff`), electric sky accents (`#38bdf8`), live telemetry emerald (`#22c55e`), and controlled gold (`#f59e0b`) for rank/reward highlights.
- **Problem Solved:** Unifies the landing page (`Home.jsx`) with the `#101213` + `#1873d3` Navbar and `/hosting` experience, replacing previous jarring alternations between light neo-brutalist boxes (`#f0f4ff` + `5px` offset black borders) and dark sections.
- **Isolation Guardrail:** All redesigned landing tokens live cleanly under `.landing-root` or `--smp-*` variables so sub-pages (`Donators`, `Vote`, `Store`, `/hosting`) remain visually intact.

---

## 2. Color Tokens (WCAG AA+ Verified)

| Token | Hex / Value | Usage |
|---|---|---|
| `--smp-bg-base` | `#0b0e14` | Primary landing page canvas |
| `--smp-bg-elevated` | `#111622` | Section alternate bands & containers |
| `--smp-surface-card` | `#151b28` | Primary interactive `Card` background |
| `--smp-surface-hover` | `#1b2334` | Card / interactive trigger hover state |
| `--smp-border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline structural borders |
| `--smp-border-accent` | `rgba(24, 115, 211, 0.45)` | Highlighted cards, active tabs |
| `--smp-brand-primary` | `#1873d3` | Primary buttons, active tab/nav indicator |
| `--smp-brand-bright` | `#2589ff` | Hover highlight for primary CTAs |
| `--smp-brand-sky` | `#38bdf8` | Subtle gradient accents & secondary badges |
| `--smp-status-live` | `#22c55e` | Online server pulse & live player counts |
| `--smp-accent-gold` | `#f59e0b` | Vote keys, rank callouts |
| `--smp-accent-anarchy` | `#ff6b1a` | `2b2t India` Anarchy callout tag only |
| `--smp-text-primary` | `#f8fafc` | Headings & key metrics (`> 14:1` contrast) |
| `--smp-text-secondary` | `#94a3b8` | Supporting descriptions & labels (`> 6:1` contrast) |
| `--smp-text-muted` | `#64748b` | Footnotes, timestamps, subtle dividers |

---

## 3. Typography System

- **Display Font (`--smp-font-display`):** `'Space Grotesk', sans-serif` — geometric precision, `font-weight: 700`, tight display tracking (`-0.03em`) on `h1`/`h2`.
- **Body & UI Font (`--smp-font-body`):** `'Plus Jakarta Sans', sans-serif` — crisp readability at `14px`–`17px` (`line-height: 1.6`).
- **Mono / Server IP Font (`--smp-font-mono`):** `'JetBrains Mono', monospace` — crisp tabular numerals (`tabular-nums`), IP addresses (`play.aloosmp.fun`), ports (`19140`, `19132`), and commands (`/server 2b2t`, `/claim`).

### Type Scale
- Hero `H1`: `clamp(2.5rem, 5vw, 4.1rem)`, line-height `1.05`
- Section `H2`: `clamp(1.75rem, 3vw, 2.5rem)`, line-height `1.15`
- Card `H3`: `1.125rem` (`18px`), weight `700`
- Lead Copy: `1.05rem` (`16.8px`), line-height `1.65`
- Body Copy: `0.9375rem` (`15px`), line-height `1.6`
- Eyebrow / Badge: `0.75rem` (`12px`), uppercase, `letter-spacing: 0.08em`, weight `700`

---

## 4. Layout & Section Cadence

1. **Container Width:** `max-width: 1200px`, horizontal padding `24px` (`16px` on `< 640px`).
2. **Vertical Rhythm:** Consistent `72px`–`96px` section padding (`52px` on mobile) separated cleanly by `1px solid var(--smp-border-subtle)` and subtle radial spotlight ambience (no visual clutter).
3. **Hero (`Hero.jsx`):** 2-column asymmetric split (`1.15fr 0.85fr`):
   - **Left:** Season 5 Live badge -> tight impactful headline -> clear 2-sentence cross-play value proposition -> `@shadcn/tabs`-powered **Quick Connect Widget** (`Java`, `Bedrock`, `2b2t India`) with 1-click IP/command copy + primary CTAs (`Start Playing`, `Vote for Rewards`).
   - **Right:** `@shadcn/card` **Live Telemetry Panel** (API server status, online players count, total players, native version `1.21.10`, India low-ping badge, and one single subtle developer signature strip).
4. **Telemetry & Live Ticker (`ServerStats.jsx` + `OnlineTicker.jsx`):** Compact horizontal telemetry strip + smooth infinite marquee of online player profiles (fixed fallback `play.aloosmp.fun`).
5. **Gameplay Pillars (`Features.jsx`):** Clean 3x2 bento grid using `<Card>` & `<Badge>` primitives with accurate Survival SMP + 2b2t India copy (replacing outdated "Hardcore 1-life" copy).
6. **Network Specs & Directories (`ServerOverview.jsx`):** Interactive `@shadcn/tabs` switching between **Connection & Specs** (Java, Bedrock, Versions, Access, Host Location, Uptime) and **Gameplay Plugins** (TerraformGenerator, DeluxeCombat, ExcellentCrates, AxAuctions, GriefPrevention, 2b2t India), plus verified server directory badges.
7. **Gallery & Quickstart (`Gallery.jsx` + `HowToJoin.jsx`):** Refined dark slate carousel frame + clean 4-step interactive onboarding flow (`Get Minecraft` -> `Add Server` -> `Follow Code` -> `Join Community`) with instant IP copy CTA.
8. **Rules, FAQ & Discord Community (`FAQ.jsx` + `Community.jsx` + `Footer.jsx`):**
   - `@shadcn/accordion` powered FAQ with keyboard navigation & smooth Radix expand/collapse transitions.
   - 4-card Server Code rules grid + live Discord member & online presence status card.
   - Footer with working section hash anchors (`/#features`, `/#join`, `/#faq`, `/donators`, `/hosting`, `/store`), accurate `© 2026 AlooSMP`, and all social/status links preserved.

---

## 5. Pure-CSS `shadcn/ui` Component Primitives (`src/components/ui/`)

No Tailwind utilities anywhere. All primitives implement `@shadcn` composition patterns and Radix UI accessibility hooks styled in `src/components/ui/shadcn.css`:
- `Button.jsx` (`variant`: `primary`, `secondary`, `outline`, `ghost`, `discord`; `size`: `sm`, `md`, `lg`, `icon`)
- `Card.jsx` (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`)
- `Badge.jsx` (`variant`: `default`, `live`, `blue`, `gold`, `anarchy`, `outline`)
- `Tabs.jsx` (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` using `radix-ui` / `@radix-ui/react-tabs`)
- `Accordion.jsx` (`Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` using `radix-ui` / `@radix-ui/react-accordion`)

---

## 6. Preserved Real Server Data & Links

- **Java IP:** `play.aloosmp.fun` (`Port: 19140`)
- **Bedrock / PE / Pojav:** `play.aloosmp.fun` (`Port: 19132`)
- **Anarchy Switch Command:** `/server 2b2t` (`/2b2t-india`)
- **Discord (AlooSMP):** `https://discord.gg/Ecf6UJq8MR` + Discord Invite API widget
- **Discord (PrimeNodes Partner):** `https://discord.gg/SDu89h9Sut` (Code: `ALOO10`)
- **Socials:** YouTube `@mralooyt`, Twitter `@mralooyt`, Instagram `@mralooyt`
- **Listings:** PlanetMinecraft, Minecraft-MP, MC Pocket Servers
- **Credit:** Website Created by **Krunal Patel** (`AlooSMP Co-Owner & Dev • Discord: ITZ_KRUNAL`)
