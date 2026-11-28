# Domain Docs

This repository uses a single-context layout.

## Before exploring

- Read `GLOSSARY.md` at the repository root.
- Read relevant architecture decision records in `docs/adr/`.

If these files do not exist, proceed silently. Do not flag their
absence or suggest creating them upfront. The domain-modeling skill
creates them when terms or decisions are resolved.

## File structure

- `GLOSSARY.md`: shared domain terminology.
- `docs/adr/`: numbered architecture decision records.

## Use the glossary's vocabulary

Use glossary terms in issue titles, proposals, hypotheses, and tests.
Avoid synonyms the glossary explicitly rejects.

If a concept is missing, reconsider whether it belongs in the domain
or note the gap for domain-modeling.

## Flag ADR conflicts

If a proposal contradicts an existing ADR, identify the ADR and explain
why the decision should be reconsidered. Do not silently override it.
