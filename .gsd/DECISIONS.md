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

---

## Phase 2: AI Brain Decisions

**Date:** 2026-04-06

### AI Strategy
- **Provider**: **Gemini API** for large context and strong reasoning.
- **Processing Flow**: Two-step logic within one request (Extract JD keywords -> Rewrite bullets).
- **Fidelity**: Strict "no-hallucination" instructions. Added `fidelity_flag` (high, medium, low) to each suggestion.
- **Response**: Structured JSON output only. Gemini JSON mode preferred.
- **Streaming**: Skip for V1 (single response processing).

### Logic Details
- **Input Handling**: Prefer most recent/relevant experience if character limits are hit.
- **Data Schema**:
  - `original_bullet`: Text from original resume.
  - `suggested_bullet`: Optimized text.
  - `alignment_reason`: Explanation of why.
  - `matched_keywords`: Array of keywords from JD.
  - `fidelity_flag`: Level of adherence to original text.
