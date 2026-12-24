# Visual Signature & Design Tokens — Variant A (De Index-snede)

Exported from Figma (`Meridian Ops`, nodes `16:2` Brand Signature A and `16:82` Tool catalog — Variant A) with the **Crisp Alabaster** light palette and matching **Graphite Dark** mode.

## 1. Core Motif (Name-Agnostic)

**De Index-snede** pairs two synchronized geometric elements that share the exact same **45° angle**:

1. **45° top-right chamfer** (precision-cut steel/card index corner, never a soft curled dog-ear).
2. **Parallel 45° stepped hairline** (a calibrated vertical/horizontal alignment line with a single parallel 45° offset).

Because the mark contains no letter ("M" or otherwise), it stays 100% valid regardless of the final commercial product name.

## 2. Restraint Rule (Max 3 Touchpoints per Screen)

To keep the workspace calm (*"A quieter way to get things done."*), the visual signature appears in **only three places**:

| # | Touchpoint | Component | Rule |
|---|---|---|---|
| 1 | **Brand mark** | `BrandMark` | Replaces generic letter-in-a-box in workspace switcher, favicons, and headers. |
| 2 | **Active nav & section anchor** | `MeridianNavBar`, `SectionAnchorRule` | `2.5px` beveled `#2563EB` bar on the active sidebar item + subtle 45° drop line under primary section headings (`ALL TOOLS`). |
| 3 | **Tool symbol tiles** | `ChamferTile` | Top-right 45° chamfer with a delicate `1.2px` deeper-tint edge hairline. |

**Do NOT apply** chamfers to search inputs, primary/secondary buttons, filter pills, dropdowns, or category tags. Those remain standard crisp `4–5px` rounded controls so the signature stays distinctive.

## 3. Color Tokens

### Crisp Alabaster (Light — Default)

| Role | Token | Hex |
|---|---|---|
| Canvas | `--bg-canvas` | `#FCFCFD` |
| Sidebar | `--bg-sidebar` | `#F4F5F7` |
| Input / elevated surface | `--bg-surface` | `#FFFFFF` |
| Active nav / tab pill | `--bg-active` | `#E9ECF1` |
| Category badge | `--bg-badge` | `#F2F4F7` |
| Primary border | `--border` | `#E4E7EC` |
| Stronger input border | `--border-strong` | `#D3D8E2` |
| Primary ink & brand mark | `--ink` | `#14171F` |
| Muted ink | `--ink-muted` | `#5A6270` |
| Faint ink | `--ink-faint` | `#858E9E` |
| Primary accent | `--accent` | `#2563EB` |
| Signal badge | `--signal` | `#C25E28` |

### Brand Assets (`web/public/assets/`)

- `brand-mark-dark.svg` — Primary dark chamfered mark (`#14171F` / `#FCFCFD`)
- `brand-mark-light.svg` — Inverted mark for dark slides and headers
- `favicon.svg` — Browser tab favicon
- `wordmark-meridian-ops.svg` — Lockup with working name (easily replaceable)
