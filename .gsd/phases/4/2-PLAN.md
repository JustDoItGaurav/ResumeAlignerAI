---
phase: 4
plan: 2
wave: 1
---

# Plan 4.2: Export Logic (Download & Clipboard)

## Objective
Implement Markdown normalization and the export actions (download .md and copy to clipboard).

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Implement Markdown Normalization</name>
  <files>src/app/page.tsx, src/utils/formatMarkdown.ts</files>
  <action>
    - Create a utility to normalize bullets (`-`) and formatting.
    - Automatically add the `# [User] - Tailored Resume` header.
    - Ensure clean section spacing.
  </action>
  <verify>Check raw string output for consistency.</verify>
  <done>Markdown generation is clean and professional.</done>
</task>

<task type="auto">
  <name>Implement Export Actions</name>
  <files>src/app/page.tsx</files>
  <action>
    - Add "Download .md" button that triggers a Blob-based download.
    - Add "Copy to Clipboard" button utilizing the Clipboard API with a temporary "Copied!" toast/feedback.
    - Ensure both actions are prominently displayed in the `isFinalized` view.
  </action>
  <verify>Download and Copy to verify content integrity.</verify>
  <done>Export actions are fully functional.</done>
</task>

## Success Criteria
- [ ] Clicking Download saves a `.md` file with the correct content.
- [ ] Clipboard contains exactly the tailored resume markdown.
- [ ] User receives visual feedback for "Copied!".
