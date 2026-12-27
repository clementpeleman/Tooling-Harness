---
name: Tooling Harness
description: EU-sovereign internal tool hub pairing an authoritative midnight-cobalt navigation spine with a bright, border-crisp operational workspace.
colors:
  cobalt-action: "#1d4ed8"
  cobalt-deep: "#1e40af"
  beacon-blue: "#2563eb"
  cobalt-wash: "#e8f0fe"
  cobalt-edge: "#b8cffc"
  midnight-spine: "#0c1526"
  spine-surface: "#132038"
  spine-active: "#1b2d4f"
  spine-rule: "#213459"
  spine-ice: "#f0f5ff"
  spine-mist: "#b5c6e3"
  spine-slate: "#8fa5ca"
  spine-dot: "#60a5fa"
  gate-teal: "#0f766e"
  gate-teal-wash: "#e6f6f4"
  gate-teal-edge: "#9ee0d8"
  scope-amber: "#9a4a06"
  scope-amber-wash: "#fef3c7"
  scope-amber-edge: "#f7c96e"
  signal-terracotta: "#b9380c"
  signal-peach-wash: "#ffedd5"
  signal-peach-edge: "#f9b584"
  ice-canvas: "#f4f7fb"
  crisp-surface: "#ffffff"
  frost-subtle: "#edf2f9"
  frost-active: "#e2ebf8"
  badge-wash: "#eef3fa"
  slate-rule: "#d8e1ef"
  slate-rule-strong: "#bcc9de"
  harbor-ink: "#0f172a"
  slate-muted: "#42526b"
  slate-faint: "#596a86"
typography:
  headline:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.35
  subhead:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.35
  mono-code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.55
  mono-ref:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: "\"tnum\" 1"
rounded:
  kbd: "4px"
  segment: "6px"
  control: "8px"
  tile: "10px"
  panel: "12px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  control-y: "10px"
  md: "12px"
  comfortable: "16px"
  panel: "20px"
  section: "24px"
  page-top: "32px"
  gutter-lg: "48px"
  page-bottom: "56px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-action}"
    textColor: "{colors.crisp-surface}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.frost-subtle}"
    textColor: "{colors.slate-faint}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.harbor-ink}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.frost-subtle}"
  spine-nav-item:
    textColor: "{colors.spine-mist}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  spine-nav-item-active:
    backgroundColor: "{colors.spine-active}"
    textColor: "{colors.spine-ice}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  posture-bar:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.harbor-ink}"
    rounded: "{rounded.panel}"
  posture-segment-hover:
    backgroundColor: "{colors.frost-subtle}"
  data-panel:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.harbor-ink}"
    rounded: "{rounded.panel}"
    padding: "20px"
  search-input:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.harbor-ink}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  segmented-tabs:
    backgroundColor: "{colors.crisp-surface}"
    rounded: "{rounded.control}"
    padding: "4px"
  segmented-tab-active:
    backgroundColor: "{colors.frost-active}"
    textColor: "{colors.harbor-ink}"
    rounded: "{rounded.segment}"
    padding: "6px 12px"
  status-pill-pass:
    backgroundColor: "{colors.gate-teal-wash}"
    textColor: "{colors.gate-teal}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  status-pill-warn:
    backgroundColor: "{colors.scope-amber-wash}"
    textColor: "{colors.scope-amber}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  status-pill-signal:
    backgroundColor: "{colors.signal-peach-wash}"
    textColor: "{colors.signal-terracotta}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  tool-tile:
    backgroundColor: "{colors.cobalt-wash}"
    textColor: "{colors.cobalt-action}"
    rounded: "{rounded.tile}"
    size: "38px"
---

# Design System: Tooling Harness

## Overview
**Creative North Star: "The Cobalt Spine"**

Tooling Harness speaks in a modern European wayfinding register: an authoritative midnight-cobalt navigation spine anchored beside an airy, daylight-clear operational workspace. The split frame signals institutional IT governance on the rail while keeping day-to-day tool discovery, Draft review, and workplace Suggestions approachable for lab technicians, finance leads, and legal counsel alike.

Every surface favors calm structural legibility over visual theatrics. The system explicitly rejects washed-out all-grey SaaS clones where navigation bleeds into content, dark SOC/NOC cyber-dashboards drenched in neon alarms, and nostalgic paper or vintage hardware costumes. Motion stays functional and brief: primary views settle upward by 4px over 180ms (`cubic-bezier(0.16, 1, 0.3, 1)`), active controls press down by 0.5px, and both effects step aside immediately under `prefers-reduced-motion`.

**Key Characteristics:**
- Anchored 256px midnight-cobalt navigation spine paired with a bright ice-slate operational canvas and crisp white data panels.
- Connected hairline posture and clearance bars that summarize draft queues, network isolation, and continuity Signals at the top of operational views.
- Border-only elevation using 1px cool-slate structural rules and tonal surface shifts without drop shadows.
- Self-hosted `Public Sans` for clear institutional prose paired with `JetBrains Mono` reserved strictly for Git refs, version tags, file paths, shortcut keycaps, and tabular metrics.
- Three disciplined semantic governance channels: deep teal for verified Gate clearance, warm amber for scope notices and archived states, and burnt terracotta for blocking findings, kill-switches, and open Signals.

## Colors
A cool, high-contrast European civic-tech palette that separates permanent navigation chrome in deep midnight navy from scannable white work panels and three unmistakable governance status hues. (Where the initial direction brief proposed softer spine inks `#e6eef9` / `#a9bcd9` and shared amber `#b45309`, the shipped build tuned spine inks brighter and split scope warnings from blocking Signals to guarantee ≥ 4.5:1 AA contrast across every surface.)

### Primary
- **Cobalt Action** (#1d4ed8): Primary action fills (`New tool`, `Approve as IT Admin`, `Release to Tool catalog`), active focus outlines, inline interactive links, and blue department tile glyphs.
- **Cobalt Deep** (#1e40af): Hover state fill on primary cobalt buttons.
- **Beacon Blue** (#2563eb): Spine `BrandMark` badge fill, pending draft counter pill in the dark navigation rail, and dark-theme primary accent (`[data-theme="dark"]`).
- **Cobalt Wash** (#e8f0fe): Soft informational callout surfaces, pending IT approval badges, text selection highlight, and blue tool tile backgrounds.
- **Cobalt Edge** (#b8cffc): 1px structural border around cobalt callouts, IT scope approval cards, and pending-review status pills.

### Secondary
- **Midnight Spine** (#0c1526): Permanent left navigation rail and mobile top header background (`#070d18` in dark mode).
- **Spine Surface** (#132038): Hover background on inactive rail links, inactive tool-count pill fill, and mobile header icon buttons.
- **Spine Active** (#1b2d4f): Selected navigation destination fill inside the cobalt rail.
- **Spine Rule** (#213459): 1px section dividers, active nav item border, and rail right-hand boundary.
- **Spine Ice** (#f0f5ff): Active navigation label and workspace title ink on the dark spine.
- **Spine Mist** (#b5c6e3): Default resting navigation link and rail footer control ink.
- **Spine Slate** (#8fa5ca): Muted rail section headers (`My tools`, `Design tokens`), workspace subtitle, and inactive tool dots.
- **Spine Dot** (#60a5fa): Active indicator dot beside the currently inspected tool under `My tools`.

### Tertiary
- **Gate Teal** (#0f766e): Verified Gate checks (`4/4 passed`), active release badges, zero-key secretless posture pills, and EU-sovereign runtime confirmations (`#2dd4bf` in dark mode).
- **Gate Teal Wash** (#e6f6f4) & **Gate Teal Edge** (#9ee0d8): Tinted fill and 1px border for passing governance pills and post-release confirmation borders.
- **Scope Amber** (#9a4a06): Non-blocking scope advisories (`Persistent /data` declared in `tool.toml`, raw outbound HTTP notice) and soft-archived status labels (`#fbbf24` in dark mode).
- **Scope Amber Wash** (#fef3c7) & **Scope Amber Edge** (#f7c96e): Fill and 1px border for scope notice and archived pills.
- **Signal Terracotta** (#b9380c): Blocking Gate findings, IT kill-switch disabled banners, SCIM-inactive owner alerts, and open colleague problem Signals (`#fb923c` in dark mode).
- **Signal Peach Wash** (#ffedd5) & **Signal Peach Edge** (#f9b584): High-visibility fill and 1px border for blocking badges, disabled warnings, and `Report problem` triggers.

### Neutral
- **Ice Canvas** (#f4f7fb): Cool daylight ground behind all main operational views and inset form fields inside white cards (`#0c1322` in dark mode).
- **Crisp Surface** (#ffffff): Primary cards, connected posture bars, directory tables, inputs, and top context header (`#121b2e` in dark mode).
- **Frost Subtle** (#edf2f9): Table column header strips, embedded preview wells, hover rows, and disabled button fills (`#17223a` in dark mode).
- **Frost Active** (#e2ebf8): Selected tab pill fill inside segmented view switchers (`#1e2d4d` in dark mode).
- **Badge Wash** (#eef3fa): Neutral department tags, version chips, and classification pills (`#19253f` in dark mode).
- **Slate Rule** (#d8e1ef): Standard 1px panel borders, table row hairlines, and posture-bar segment dividers (`#233252` in dark mode).
- **Slate Rule Strong** (#bcc9de): Higher-contrast 1px border on text inputs, selects, secondary buttons, and embedded runtime frames (`#31456e` in dark mode).
- **Harbor Ink** (#0f172a): Page titles, tool names, table values, and primary UI labels (`#eef3fc` in dark mode).
- **Slate Muted** (#42526b): Lead descriptions, secondary metadata, resting tab labels, and table headers (`#b4c3de` in dark mode).
- **Slate Faint** (#596a86): Breadcrumb slashes, input placeholders, inline metadata icons, and audit timestamps (`#92a5c7` in dark mode).

### Named Rules
**The Spine-Workspace Split Rule.** Keep the deep midnight-cobalt palette (`#0c1526` through `#213459`) confined exclusively to the navigation spine and mobile header bar; operational workspaces remain bright (`#f4f7fb` canvas with `#ffffff` panels) in light mode and shift cleanly via `[data-theme="dark"]` tokens when toggled.

**The Semantic Posture Rule.** Reserve Cobalt (`#1d4ed8`) for interactive actions and pending human decisions, Gate Teal (`#0f766e`) for verified automated checks and healthy posture, Scope Amber (`#9a4a06`) for non-blocking notices and soft archives, and Signal Terracotta (`#b9380c`) for hard blocks, disabled kill-switches, and open operational Signals.

## Typography
**Display / Body / Label-Mono Fonts:** Self-hosted variable `Public Sans` (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` fallback) carries every heading, paragraph, table header, and control with crisp, neutral European civic clarity. Self-hosted variable `JetBrains Mono` (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` fallback) provides unmistakable technical precision for machine identifiers without turning the interface into a developer terminal.

### Hierarchy
- **Headline / Page Title** (700 weight, 28px, 1.18 line-height, -0.025em tracking): Top-level view headings (`Tool catalog`, `Draft version review`, `Signals`, `Tool register`, and active tool titles).
- **Title / Panel Banner** (600 weight, 17px, 1.35 line-height): Primary subject headers inside summary and release confirmation cards.
- **Subhead / Row & Section Title** (600 weight, 14px to 15px, 1.4 line-height): Directory tool titles, card section headers, posture-bar primary values, and empty-state headings (`15px`).
- **Lead Body** (400 weight, 14px, 1.5 line-height, max 65ch measure): View-level introductory descriptions directly beneath the 28px page title.
- **Operational Body** (400 to 600 weight, 13px, 1.45 line-height, max 65ch–72ch measure): Tool descriptions, Gate check summaries, buttons, search inputs, navigation links, and data table cells.
- **UI Label** (500 to 600 weight, 12px, 1.35 line-height): Table column headers, form field labels, segmented tab items, posture-bar captions, and spine group titles (`My tools`).
- **Monospace Code** (400 to 500 weight, 12px, 1.55 line-height): Copyable coding-agent fix prompts and inline CLI references (`th mcp`, `/data`).
- **Monospace Reference** (500 to 600 weight, 11px, 1.3 line-height, `tabular-nums`): Git branch refs (`refs/drafts/draft-042`), semantic version tags (`v1.0`), sample filenames (`valid.csv`), runtime URLs, shortcut keycaps (`⌘K`), counter pills, and audit timestamps.

### Named Rules
**The Monospace Restraint Rule.** Set prose, navigation, buttons, and table headers in `Public Sans`; apply `JetBrains Mono` strictly to Git branches, draft/version identifiers, file paths, CLI commands, domain URLs, shortcut keycaps, and numeric badge counters.

**The Tabular Alignment Rule.** Enforce `font-variant-numeric: tabular-nums` on every table, posture metric, badge counter, and timestamp so vertically stacked readings, counts, and versions align to the pixel.

## Layout
The application shell pairs a fixed `256px` left Midnight-Cobalt navigation spine on viewports `768px` (`md`) and wider with a fluid main workspace column topped by a `52px` white context breadcrumb header (`32px` horizontal padding at `md`, `48px` at `lg`). Below `768px`, the left spine collapses into a compact top Midnight-Cobalt header bar with an expandable drawer menu.

Inside the scrollable workspace, every primary view centers within a `1100px` maximum width container (`20px` horizontal padding on mobile, `36px` from `640px` `sm`, `48px` from `1024px` `lg`, with `32px` top padding and `56px` bottom breathing room). Major view blocks stack vertically on a steady `24px` rhythm (`gap-6`).

Multi-item summaries use connected hairline grids rather than floating stat cards: a 3-column equal grid (`md:grid-cols-3`) for the Governance Posture Bar and Sovereignty Register Bar, and a 4-column equal grid (`sm:grid-cols-4`) for the Draft Clearance Pipeline, separated by `1px` internal `divide` borders. Directory tables lock onto explicit multi-column tracks at `1024px` (`lg`): `2.2fr 1.45fr 1fr 116px` in the Tool catalog and `1.8fr 1.45fr 1.15fr 120px` in the Tool register, stacking cleanly into single-column rows with `52px` icon-aligned left indentation on narrower screens.

## Elevation & Depth
Tooling Harness uses **no drop shadows** anywhere in the interface. Depth and hierarchy come exclusively from three crisp tonal planes—Ice Canvas (`#f4f7fb`), Crisp Surface (`#ffffff`), and Frost Subtle (`#edf2f9`)—bounded by `1px` solid structural borders (`#d8e1ef` for containers and dividers, `#bcc9de` for interactive inputs, selects, secondary buttons, and embedded runtime windows).

**Shadow Vocabulary:**
- `none`: Applied universally across navigation, posture bars, cards, buttons, tables, and modals. Interactive elevation is communicated through border darkening (`#bcc9de` → `#1d4ed8` on hover/focus) and subtle surface washes (`#ffffff` → `#edf2f9`).
- Keyboard focus ring: `2px solid #1d4ed8` (`var(--accent)`) with `2px` `outline-offset` on `:focus-visible`.

### Named Rules
**The Border-Only Elevation Rule.** Separate panels, rows, and controls with `1px` solid borders and tonal background steps; never pair a structural border with a soft box-shadow or floating card blur.

## Shapes
Corners follow a strict four-tier radius hierarchy matched to nesting depth:
- **Outer data containers (`12px` radius):** Connected posture and pipeline bars, directory tables, Gate check sections, embedded tool frames, feedback forms, and callout banners (`overflow: hidden` clips internal header strips cleanly).
- **Department icon tiles (`10px` radius):** Square `38px` (`40px`–`44px` in detail headers) tinted tool badges with `1px` hue-matched borders.
- **Interactive controls (`8px` radius):** Primary and secondary buttons, spine navigation buttons, search bars, form inputs, select menus, and outer segmented-tab tracks.
- **Nested segments & inline chips (`6px` radius) / Keycaps (`4px` radius) / Status pills (`9999px` radius):** Inner active tab buttons and neutral category/version chips use `6px` corners, keyboard shortcut hints (`⌘K`) use `4px`, and semantic governance status badges (`4/4 passed`, `draft-042`, `3 open`, `Disabled`) use full `9999px` pills with `1px` semantic borders.

The `BrandMark` signature (`24px` square in desktop spine, `22px` on mobile) sets an asymmetric white T-bar and light-blue sub-bar (`#93c5fd` on spine, `#bfdbfe` on light surfaces) inside a `6px`-rounded cobalt square without literal monogram letters.

## Components

### Buttons
Crisp, compact operational triggers (`13px` `Public Sans` semibold, `12px` in dense row actions) that reserve solid fills for the single primary progression on a screen.
- **Primary Button (`button-primary`):** `8px` radius, Cobalt Action (`#1d4ed8`) fill, white ink, `10px 16px` padding (`8px 16px` in compact bars) with `14px`–`15px` inline Lucide icon. Hover shifts to Cobalt Deep (`#1e40af`); active presses `translateY(0.5px)`; `:focus-visible` shows a `2px` cobalt outline offset by `2px`; disabled locks (`Release to Tool catalog` when blocked or awaiting IT) switch to Frost Subtle (`#edf2f9`) fill, Slate Rule (`#d8e1ef`) `1px` border, Slate Faint (`#596a86`) ink, and `cursor: not-allowed`.
- **Secondary Button (`button-secondary`):** `8px` radius, Crisp Surface (`#ffffff`) fill, `1px` Slate Rule Strong (`#bcc9de`) border, Harbor Ink (`#0f172a`), `10px 16px` padding. Hover shifts background to Frost Subtle (`#edf2f9`) or sharpens border to Cobalt Action (`#1d4ed8`) on copy/export actions.
- **Problem / Kill-Switch Trigger:** `8px` radius, Signal Peach Wash (`#ffedd5`) fill with `1px` Signal Peach Edge (`#f9b584`) border and Signal Terracotta (`#b9380c`) ink for `Report problem`, or subtle neutral fill (`#edf2f9`) shifting border and ink to Signal Terracotta (`#b9380c`) on hover for `Disable`.

### Midnight Spine Navigation
Permanent wayfinding rail (`256px` wide, `#0c1526` ground, `1px` `#213459` right border) housing workspace identity, primary routes, `My tools` shortcuts, and demo/theme controls.
- **Spine Item (`spine-nav-item`):** Full-width `8px`-rounded button, `8px 12px` padding, `10px` icon-to-label gap (`15px` stroke icon), `13px` medium Spine Mist (`#b5c6e3`) ink, transparent `1px` border. Hover shifts background to Spine Surface (`#132038`) and ink to Spine Ice (`#f0f5ff`). Active route (`spine-nav-item-active`) applies Spine Active (`#1b2d4f`) fill, `1px` Spine Rule (`#213459`) border, and `600` weight Spine Ice (`#f0f5ff`) ink. Trailing `9999px` monospace pills (`11px`) display live counts in neutral (`#132038`), Beacon Blue (`#2563eb` for waiting drafts), or deep rust (`#9a3412` fill with `#ffedd5` ink for open Signals).

### Governance Posture & Clearance Bars (Signature Component)
Connected multi-segment status strips that turn security, compliance, and release steps into scannable first-viewport wayfinding.
- **Anatomy:** `12px`-rounded Crisp Surface (`#ffffff`) container with `1px` Slate Rule (`#d8e1ef`) outer border and `1px` internal hairline dividers (`3` columns on Catalog and Register; `4` stages on Draft review). Each interactive segment uses `14px 16px` padding, pairing a `12px` medium Slate Muted caption above a `14px` semibold Harbor Ink status line and a trailing `9999px` semantic monospace pill (`11px`). Hovering interactive segments washes the cell in Frost Subtle (`#edf2f9`).

### Inputs & Segmented View Tabs
Explicitly labeled, high-contrast form and filter controls built for rapid keyboard and mouse operation.
- **Search & Text Inputs (`search-input`):** `8px` radius, `1px` Slate Rule Strong (`#bcc9de`) border, Crisp Surface (`#ffffff`) fill on canvas toolbars (or Ice Canvas `#f4f7fb` fill when nested inside a white form card), `10px 14px` padding, `13px` Harbor Ink text with Slate Faint (`#596a86`) placeholder, and an inline `4px`-rounded `⌘K` keycap (`11px` mono on `#edf2f9`). Focus transitions the border directly to Cobalt Action (`#1d4ed8`). Every form field in composer cards pairs with an explicit `12px` semibold `<label>` above the input.
- **Segmented Tabs (`segmented-tabs`):** `8px`-rounded Crisp Surface (`#ffffff`) track with `1px` Slate Rule (`#d8e1ef`) border and `4px` inset padding. Tab buttons (`6px` radius, `6px 12px` padding, `12px` text) sit in Slate Muted (`#42526b`) when inactive and switch to Frost Active (`#e2ebf8`) fill with semibold Harbor Ink (`#0f172a`)—or semantic washes on Draft scenario toggles—accompanied by `11px` monospace `tabular-nums` counts.

### Directory Tables & Data Panels
Structured `12px`-rounded Crisp Surface (`#ffffff`) containers (`1px` `#d8e1ef` border) that align multi-attribute tool governance metadata without card clutter.
- **Anatomy:** Optional `12px` semibold Slate Muted header bar on Frost Subtle (`#edf2f9`, `10px 20px` padding, `1px` bottom border) over full-width rows (`16px 20px` padding) divided by `1px` `#d8e1ef` hairlines. Interactive catalog rows shift to `75%` Frost Subtle on hover while shifting the `14px` semibold tool title and trailing arrow toward Cobalt Action (`#1d4ed8`).

### Status Pills & Scope Chips
Compact indicators distinguishing immutable technical metadata from actionable governance posture.
- **Semantic Status Pills (`status-pill-pass`, `status-pill-warn`, `status-pill-signal`):** `9999px` pill radius, `2px 10px` padding, `1px` semantic border (`#9ee0d8`, `#f7c96e`, or `#f9b584`) over matching soft wash (`#e6f6f4`, `#fef3c7`, or `#ffedd5`), `11px` `JetBrains Mono` (for counts/versions) or `Public Sans` semibold (for state labels).
- **Metadata & Scope Chips:** `6px` radius, `2px 8px` padding, `11px` medium Slate Muted (`#42526b`) ink on Badge Wash (`#eef3fa`) for categories/versions, or `1px` `#d8e1ef` bordered Frost Subtle (`#edf2f9`) with an `11px` leading icon (`GlobeLock`, `Database`) for network egress and `/data` scope.

### Department Tool Tile (`ToolTile`)
Tinted `10px`-rounded square icon container (`38px` in catalog rows, `40px`–`44px` in headers) with a `1px` hue-matched border that gives each tool quiet visual identity across five department palettes:
- **Blue:** `#e8f0fe` fill, `#bfd3fb` border, `#1d4ed8` icon.
- **Sage:** `#e6f5f1` fill, `#b4dfd4` border, `#0f6b58` icon.
- **Sand:** `#fef4e2` fill, `#f2d59f` border, `#8f4f08` icon.
- **Mint:** `#e5f6f3` fill, `#aedfd6` border, `#0f766e` icon.
- **Lavender:** `#eef0fd` fill, `#c9cff9` border, `#3730a3` icon.

## Do's and Don'ts

### Do:
- **Do** keep the `256px` left navigation spine in Midnight Spine (`#0c1526`) paired with the bright Ice Canvas (`#f4f7fb`) and Crisp Surface (`#ffffff`) workspace so wayfinding and operational content maintain an unmistakable boundary.
- **Do** group top-of-page governance metrics and release stages into a single `12px`-rounded container divided by `1px` `#d8e1ef` hairlines rather than scattering detached stat cards.
- **Do** restrict `JetBrains Mono` (`11px`–`12px`) to Git refs, version numbers, filenames, CLI commands, runtime URLs, keycaps, and `tabular-nums` counters, keeping all headings and prose in `Public Sans`.
- **Do** pair every semantic status pill with its matching three-part token triad (wash fill + `1px` edge border + ≥ 4.5:1 foreground ink) and a clear text label or icon, never color alone.
- **Do** place explicit `12px` semibold `<label>` elements above every text input and textarea, using Ice Canvas (`#f4f7fb`) field backgrounds when nested inside white (`#ffffff`) form panels.

### Don't:
- **Don't** add drop shadows, ambient glows, or glassmorphism blurs to bordered panels, buttons, or tables; elevation is strictly `1px` border and surface-tone driven.
- **Don't** introduce uppercase tracked eyebrow kickers above page `h1` titles; lead operational views directly with the `28px` bold `Public Sans` heading and `14px` muted subtitle.
- **Don't** use Signal Terracotta (`#b9380c`) for routine advisories or pending IT approvals; reserve terracotta for hard Gate blocks, kill-switch disables, SCIM missing owners, and reported problems.
- **Don't** mix arbitrary corner radii on sibling elements; adhere strictly to `12px` panels, `10px` tool tiles, `8px` controls, `6px` inner segments/chips, and `9999px` semantic pills.
- **Don't** style the operational workspace as a dark neon cyber-dashboard by default or flatten the navigation rail into the same light grey as the canvas.
