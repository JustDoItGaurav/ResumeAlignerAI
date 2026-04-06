---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Next.js Initialization

## Objective
Initialize a standard Next.js application with Tailwind CSS in the current directory.

## Context
- .gsd/SPEC.md
- .gsd/DECISIONS.md

## Tasks

<task type="auto">
  <name>Initialize Next.js app</name>
  <files>./</files>
  <action>
    Run `npx create-next-app@latest ./` with the following non-interactive flags:
    --ts (TypeScript), --tailwind, --eslint, --src-dir, --app, --import-alias "@/*".
    Ensure it installs in the current directory without overwriting GSD files.
  </action>
  <verify>Test-Path "package.json"</verify>
  <done>package.json exists and contains next/tailwind dependencies.</done>
</task>

<task type="auto">
  <name>Clean up boilerplate</name>
  <files>src/app/page.tsx, src/app/globals.css</files>
  <action>
    - Remove default Next.js branding from `page.tsx`.
    - Setup a basic professional layout shell.
    - Set default font to a clean sans-serif via Tailwind.
  </action>
  <verify>View src/app/page.tsx</verify>
  <done>Clean boilerplate without Next.js default welcome screen.</done>
</task>

## Success Criteria
- [ ] Next.js app is initialized and running.
- [ ] Tailwind CSS is configured.
- [ ] Boilerplate is removed.
