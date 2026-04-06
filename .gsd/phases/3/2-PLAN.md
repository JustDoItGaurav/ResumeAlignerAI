---
phase: 3
plan: 2
wave: 1
---

# Plan 3.2: Virtual Resume State & Persistence

## Objective
Implement state management for tracking accepted/edited suggestions and persisting it to localStorage.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Implement Accept/Reject Logic</name>
  <files>src/app/page.tsx</files>
  <action>
    - Define a `suggestions` state in `page.tsx` loaded from the Gemini result.
    - Track `isAccepted` (boolean) and `modifiedText` (string) for each suggestion.
    - If `isAccepted` is true, replacement occurs in the "Tailored Resume" state.
    - If `isAccepted` is false, original text remains.
  </action>
  <verify>Toggle a suggestion and verify the preview updates instantly.</verify>
  <done>Interactive selection logic works with live preview.</done>
</task>

<task type="auto">
  <name>Persistence for Suggestion State</name>
  <files>src/app/page.tsx</files>
  <action>
    - Sync the entire `suggestions` state (including edits and accepted flags) to `localStorage`.
    - Key: `ra_suggestions_v1`.
    - Ensure it restores correctly on refresh (loading state check).
  </action>
  <verify>Accept a few changes, refresh, and confirm they are still accepted.</verify>
  <done>Session progress is saved across refreshes.</done>
</task>

## Success Criteria
- [ ] User can accept/dismiss individual bullet rewrites.
- [ ] Edits to suggestions are saved.
- [ ] Progress is stored in localStorage.
