# DECISIONS.md — Project Decision Log

## Phase 1: Foundation Decisions

**Date:** 2026-04-06

### Scope & Layout
- **Side-by-side (split-screen)** layout for Resume and Job Description inputs to allow easy reference.
- **Input Types**: Plain `<textarea>` elements only for V1.
- **Storage**: Use `localStorage` to persist inputs and prevent data loss on refresh.

### Approach
- **Chose**: Option A (Lightweight & Fast).
- **Reason**: We want to minimize unnecessary dependencies like `react-hook-form` or `zod` for now, focusing on speed and simplicity.

### Constraints & Design
- **Tech Stack**: Standard Next.js (React) init + Tailwind CSS.
- **Aesthetics**: Minimalist and professional (light mode default).
-**Principle**: Optimize for speed and simplicity.
