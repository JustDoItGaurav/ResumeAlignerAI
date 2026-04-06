---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Alignment Component Library

## Objective
Create the Suggestion Card and Preview components for the interactive review flow.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Build SuggestionCard component</name>
  <files>src/components/SuggestionCard.tsx</files>
  <action>
    - Individual card UI showing:
      - `original_bullet` (smaller, grayed out).
      - `suggested_bullet` (primary focus, inline editable).
      - `fidelity_flag` (badge: Green/Yellow/Red).
      - `matched_keywords` (tags).
      - `alignment_reason` (as a tooltip or subtle detail).
      - `Accept/Dismiss` buttons.
  </action>
  <verify>Test card rendering in isolated container.</verify>
  <done>SuggestionCard component is styled and correctly maps data.</done>
</task>

<task type="auto">
  <name>Build Live Preview Panel</name>
  <files>src/components/ResumePreview.tsx</files>
  <action>
    - Create a clean resume-like layout (A4-proportions, professional typography).
    - It should accept the "current state" of the resume and reflect accepted suggestions.
    - Uses Markdown-like rendering for simplicity.
  </action>
  <verify>Verify panel is responsive and clean in UI.</verify>
  <done>Preview panel reflects current virtual resume state.</done>
</task>

## Success Criteria
- [ ] Cards display all metadata correctly (fidelity, keywords).
- [ ] Inline editing is possible on the suggested text.
- [ ] Preview panel looks professionally formatted.
