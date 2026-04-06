---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Gemini API Integration

## Objective
Set up the Gemini AI API integration in a Next.js serverless route with environment variables.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md

## Tasks

<task type="auto">
  <name>Set up Environment Variables</name>
  <files>.env.local, .gitignore</files>
  <action>
    - Create `.env.local` containing `GEMINI_API_KEY=your_key_here`.
    - Ensure `.env.local` is listed in `.gitignore` (Next.js defaults should have this, but verify).
  </action>
  <verify>Test-Path ".env.local"</verify>
  <done>Env setup complete.</done>
</task>

<task type="auto">
  <name>Create API Proxy Route</name>
  <files>src/app/api/analyze/route.ts</files>
  <action>
    - Create a POST route using Next.js Route Handlers.
    - Install `@google/generative-ai` SDK.
    - Implement a basic request wrapper that takes `resume` and `jd` as body parameters.
    - Return a placeholder JSON response for now.
  </action>
  <verify>Run local build/dev and test POST endpoint via curl or similar.</verify>
  <done>API endpoint responds to POST requests.</done>
</task>

## Success Criteria
- [ ] Gemini SDK is install and configured.
- [ ] API key is secured in env.
- [ ] Basic POST endpoint exists and returns JSON.
