---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: Core Input UI

## Objective
Implement side-by-side textarea inputs for the resume and JD, persisted via localStorage.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Build Input Components</name>
  <files>src/components/ResumeForm.tsx, src/app/page.tsx</files>
  <action>
    - Create a SplitScreen component or layout in `page.tsx`.
    - Implement two large `<textarea>` fields for "Generic Resume" and "Job Description".
    - Design follows minimalist/professional theme (clean borders, good padding).
  </action>
  <verify>Check layout consistency in browser preview.</verify>
  <done>Inputs are side-by-side and responsive.</done>
</task>

<task type="auto">
  <name>Implement LocalStorage Persistence</name>
  <files>src/app/page.tsx</files>
  <action>
    - Save text to `localStorage` on every change (`onChange`).
    - Load initial values from `localStorage` on component mount (`useEffect`).
    - Use keys: `ra_resume_text`, `ra_jd_text`.
  </action>
  <verify>Refresh page after typing to confirm persistence.</verify>
  <done>Typed text survives page refreshes.</done>
</task>

## Success Criteria
- [ ] Users can enter text into both fields simultaneously.
- [ ] Split-screen layout is visually balanced.
- [ ] LocalStorage prevents data loss on refresh.
