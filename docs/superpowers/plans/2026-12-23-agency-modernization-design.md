# Agency Expansion & Modernization Implementation Plan

> **Status (2026-12-27): Implemented.** Shipped in the December 2026 build-out (bento delivery diagrams, expanded services, docs modernization). Historical plan retained as a record — current shipped state lives in `README.md`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernize documentation, expand service offerings (AI Audits, Visual APIs, UI Systems), implement interactive capability heatmaps, and fortify existing AI tools.

**Architecture:** Component-driven enhancement; adding modular service routes and interactive dashboard components; updating documentation with architectural Mermaid graphs.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind 4, Framer Motion, Mermaid.js, Zod.

**Spec:** `upload/AGENCY_MASTER_SPEC.md`

## Global Constraints

- Must follow Obsidian Cyber-Minimalist (#09090B) visual system.
- All new services must include JSON-LD schema metadata for GEO/AEO.
- Zero placeholder stubs or `TODO` comments in final PR.
- Maintain existing CI/CD compatibility.

## Review Focus

1. **Service Metadata:** Do the new service routes generate correct JSON-LD `Service` schema?
2. **Visual Contrast:** Do new Obsidian-Neon components meet WCAG contrast guidelines for dark mode?
3. **Data Integrity:** Does the new capability heatmap handle empty or malformed dataset inputs?
4. **Error Handling:** Does the AI generator UI crash on API timeout, or does it show a user-friendly status?
5. **Component Performance:** Does the interactive heatmap layout trigger excessive re-renders during interactions?

---

### Task 1: Documentation Modernization
- **Files:** Modify `README.md` (Already done), Create `docs/architecture.md`, Modify `rhasan-studio/README.md`
- **Interfaces:** N/A

- [ ] **Step 1: Write `docs/architecture.md` with system Mermaid graphs**
- [ ] **Step 2: Update `rhasan-studio/README.md` to reference main root `README.md`**
- [ ] **Step 3: Commit**

### Task 2: Service Expansion
- **Files:** Create `rhasan-studio/src/app/services/ai-audits/page.tsx`, Create `rhasan-studio/src/app/services/visual-api/page.tsx`, Create `rhasan-studio/src/app/services/obsidian-ui/page.tsx`
- **Interfaces:** Consume `rhasan-studio/src/lib/solutions.ts`

- [ ] **Step 1: Scaffolding new service routes with JSON-LD schema components**
- [ ] **Step 2: Implement content for AI Audits**
- [ ] **Step 3: Implement content for Visual APIs**
- [ ] **Step 4: Implement content for Obsidian UI Systems**
- [ ] **Step 5: Commit**

### Task 3: Interactive Design Enhancements
- **Files:** Create `rhasan-studio/src/components/studio/CapabilityHeatmap.tsx`, Modify `rhasan-studio/src/app/studio/page.tsx`
- **Interfaces:** Produce `CapabilityHeatmap` component

- [ ] **Step 1: Design `CapabilityHeatmap` with Framer Motion hover states**
- [ ] **Step 2: Integrate into `studio/page.tsx`**
- [ ] **Step 3: Commit**

### Task 4: AI Feature Fortification ("AI Solves")
- **Files:** Modify `rhasan-studio/src/app/api/generate-image/route.ts`
- **Interfaces:** Consumes `zod` for request validation

- [ ] **Step 1: Add robust Zod schema validation to image generation API**
- [ ] **Step 2: Add explicit error state handling to `rhasan-studio/src/components/tools/AiImageGenerator.tsx`**
- [ ] **Step 3: Commit**
