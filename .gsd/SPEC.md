# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
An AI-powered career co-pilot that meticulously re-aligns a user's existing resume to a specific job description, focusing on keyword optimization and contextual relevance without ever hallucinating new experiences.

## Goals
1. **Intelligent Alignment**: Identify key skills and qualifications from a Job Description (JD) and map them to the user's provided resume.
2. **Interactive Transformation**: Provide suggested rewrites for resume bullets and summaries that the user can review and edit before finalization.
3. **Fidelity-First AI**: Ensure the LLM strictly re-contextualizes existing resume data (no creating fake experience).
4. **Professional Export**: Generate clean, optimized Markdown output suitable for conversion to PDF or ATS-friendly formats.

## Non-Goals (Out of Scope for V1)
- **Direct PDF/DOCX Parsing**: V1 will focus on text copy-paste.
- **Automated Job Applications**: No direct integration with job boards (LinkedIn, Indeed).
- **Multi-Resume Management**: No database for storing multiple versions (V1 is session-based).
- **Resume Templates/Design**: High-level styling is out of scope; focus is on content.

## Users
Job seekers who want to tailor their resumes quickly and effectively for multiple applications while maintaining complete control over the final content.

## Constraints
- **Technical**: Must use Next.js (React) and serverless API routes.
- **AI Reliability**: Prompts must be engineered to prevent "creative" hallucinations of skills not present in the original resume.
- **Privacy**: Resume data should be handled securely (session-based or ephemeral).

## Success Criteria
- [ ] Users can paste a resume and JD and receive a list of actionable rewrite suggestions.
- [ ] The system accurately identifies at least 80% of key skills from a provided JD.
- [ ] Users can edit/accept suggestions in an interactive UI.
- [ ] Final output is a downloadable or copyable Markdown file.
