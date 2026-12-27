---
status: accepted
---

# One platform flow over two separate maker routes

Earlier discovery split makers into two tracks—an "own workflow" (*Eigen werkwijze*) and a "guided workflow" (*Begeleide werkwijze*)—and invested heavily in rehearsing step-by-step Claude Code guidance for complete beginners. That pulled the project away from its core problem (*controlled sharing, scanning, ownership, and workplace collaboration*) and into competing with coding-agent vendors on beginner onboarding UX.

We drop the two-route split for V1. The **Toolplatform** has one flow for all makers regardless of which coding agent they use. Light maker guidance stays inside that flow—through starter templates, concise `AGENTS.md` conventions, and plain-language feedback from the **Controlepoort**—rather than a separate guided build environment.

## Consequences

- The Phase 1 guided-maker trial track and simulated-maker rehearsals are parked as historical findings (archived in Git at tag [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/tree/archive/phase1-trials) and removed from `main`); no further simulated rehearsals will be run to micro-tune agent prompts.
- Existing demo work (`measurement-file-demo`) shifts role from a beginner-coaching testbed to a concrete starter template and test fixture for the intake and scanning gate.
- Product validation now focuses directly on the core value: controlled sharing, security/quality scanning of employee-built apps, ownership, and colleague **Suggesties**.
