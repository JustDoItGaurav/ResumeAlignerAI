---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Finalization View & Transition

## Objective
Implement the "Finalize" view that shows the polished resume draft and hides the review controls.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Implement "Finalize" State</name>
  <files>src/app/page.tsx</files>
  <action>
    - Add a `isFinalized` boolean to the page state.
    - Add a "Finalize & Export" button to the Review flow.
    - When `true`, hide the "Suggestion Cards" panel and expand the "Live Preview" to full width.
  </action>
  <verify>Toggle finalize state and check UI transition.</verify>
  <done>Finalize view successfully simplifies the UI for export.</done>
</task>

<task type="auto">
  <name>Implement Back-to-Edit Navigation</name>
  <files>src/app/page.tsx</files>
  <action>
    - Ensure users can return to the input screen (preserving all state).
    - Ensure users can return to the review flow from the finalize screen.
  </action>
  <verify>Navigate back and forth to ensure no state is lost.</verify>
  <done>Navigation is smooth and non-destructive.</done>
</task>

## Success Criteria
- [ ] Finalize view focus is 100% on the resume.
- [ ] No suggestions are lost during navigation.
