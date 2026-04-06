---
phase: 2
plan: 2
wave: 1
---

# Plan 2.2: Structured Analysis Logic

## Objective
Implement the two-step prompt analysis logic to extract keywords and suggest high-fidelity rewrites.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md
- src/app/api/analyze/route.ts

## Tasks

<task type="auto">
  <name>Engineer Prompt Template</name>
  <files>src/app/api/analyze/route.ts</files>
  <action>
    Define a prompt in the API route that instructions Gemini to:
    1. Extract top 10 skills/keywords from the `jd`.
    2. Segment the `resume` into points (bullets).
    3. For each bullet, suggest a rewrite targeting those keywords.
    4. MUST follow "fidelity" constraint: no hallucinating.
    5. MUST return valid JSON array of objects with schema:
       - original_bullet
       - suggested_bullet
       - alignment_reason
       - matched_keywords
       - fidelity_flag (high, medium, low)
  </action>
  <verify>Run several test batches through the API to ensure JSON output is consistently valid.</verify>
  <done>API returns the structured JSON and adheres to constraints.</done>
</task>

<task type="auto">
  <name>Connect UI Button to API</name>
  <files>src/app/page.tsx</files>
  <action>
    - Replace the `alert()` on the "Analyze Alignment" button with a real `fetch()` call to `/api/analyze`.
    - Show a loading state (e.g., "Analyzing experience...") while waiting.
    - Log the response to the console for verification and transition into Phase 3 planning.
  </action>
  <verify>Button click triggers API call and logs output JSON.</verify>
  <done>UI successfully fetches AI analysis.</done>
</task>

## Success Criteria
- [ ] Prompt returns structured JSON with no hallucinations.
- [ ] Each suggestion includes a fidelity flag and alignment reason.
- [ ] UI is successfully connected to the backend.
