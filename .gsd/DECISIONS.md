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

---

## Phase 3: Alignment Flow Decisions

**Date:** 2026-04-06

### Interaction Model
- **Suggestion Cards**: Individual evaluation of each change for maximum trust.
- **Editing**: **Inline** editing for suggestions (lower friction).
- **Badges/Tagging**:
  - Color-coded `fidelity_flag`: Green (High), Yellow (Med), Red (Low).
  - Keyword tags on each card (reinforce logic).

---

## Phase 4: Finalization Decisions

**Date:** 2026-04-06

### Export & Review
- **Finalize View**: Focused "Export Preview" screen (hides suggestion cards).
- **Export Channels**:
  - Download as `.md` file.
  - Copy to Clipboard.
- **Markdown Hygiene**: Normalize bullet markers (`-`) and clean structure.
- **Navigation**: "Back to Edit" / "Back to Inputs" toggle (persists search history).

### Formatting
- Standard single-column Markdown (portability first).
- Clean, intentional headers (`# Tailored Resume`).
