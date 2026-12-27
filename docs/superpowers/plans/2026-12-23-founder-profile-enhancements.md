# Founder Profile Enhancements Implementation Plan

> **Status (2026-12-27): Implemented.** Person schema extension and Founder Spotlight/About redesign shipped. Historical plan retained as a record — note it predates the XYFlow removal and test-suite growth (now 41 tests in 8 files); `README.md` is the current truth.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enhance the JSON-LD Person schema with complete structured data and redesign the Founder Spotlight / About page with better visual design, layout, new content sections, and mobile responsiveness.

**Architecture:** The JSON-LD schema lives in `src/components/seo/JsonLdSchema.tsx` and is consumed by all pages. The Founder Spotlight component is on the home page (`src/components/home/FounderSpotlight.tsx`) and the full About page is at `src/app/about/page.tsx`. Both use shared motion utilities and design tokens. Changes are isolated to these files plus any new components we create.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React icons, custom design tokens (`obsidian`, `accent`, `accent-emerald`, etc.)

**Spec:** This plan implements the user's request for:
1. JSON-LD Person schema merged with user's provided version
2. Visual polish/refinement of Founder/About sections
3. Layout restructure 
4. New design elements (testimonials, featured projects, certifications, speaking)
5. Mobile/responsive improvements

## Global Constraints

- Preserve existing design token system (colors, spacing, typography from `globals.css`)
- Keep Framer Motion animation patterns consistent with existing `motion/` components
- Maintain accessibility (semantic HTML, ARIA labels, focus states)
- All new components must be typed with TypeScript interfaces
- Follow existing file structure conventions (`src/components/home/`, `src/components/about/`, etc.)
- JSON-LD must validate against Schema.org Person and ProfessionalService types
- Interactive graphs (SkillsGraphFlow, DeliveryPipelineFlow) must remain functional

## Review Focus

| Input / Condition | Expected Behavior |
|-------------------|-------------------|
| JSON-LD with missing required fields | Google Rich Results Test passes; all required Person/Organization fields present |
| Mobile viewport (< 640px) | Hero stacks vertically, timeline is readable, interactive graphs are touch-draggable |
| Touch interaction on SkillsGraphFlow | Nodes can be dragged, connections made without mouse hover dependency |
| Screen reader on Founder Spotlight | Portrait has alt text, timeline reads chronologically, links announce purpose |
| Schema validation on deployment | `npm run build` succeeds; no TypeScript errors; structured data extracts cleanly |

---

### Task 1: Enhance JSON-LD Person Schema

**Files:**
- Modify: `src/components/seo/JsonLdSchema.tsx`

**Interfaces:**
- Consumes: `organization`, `person`, `faq` objects (existing)
- Produces: Updated `person` object with merged fields

- [ ] **Step 1: Write failing test for Person schema completeness**

```typescript
// Test that person object has all required Schema.org Person fields
// and merges user's provided fields (worksFor as Independent, Rhasan2026 links)
```

Run: `npx jest src/components/seo/JsonLdSchema.test.tsx` (or vitest equivalent)
Expected: FAIL - missing fields from user's version

- [ ] **Step 2: Update `person` object in `JsonLdSchema.tsx`**

Merge the best of both versions:
- Keep: `@id`, `alumniOf`, detailed `knowsAbout`, `address` with postalCode
- Add from user's version: `url` (GitHub profile), `image` (GitHub avatar), `sameAs` with LinkedIn/Twitter/Rhasan2026 links
- Update `worksFor` to include both RhasanStudio and Independent/Freelance
- Add `telephone` in international format

- [ ] **Step 3: Verify JSON-LD renders correctly**

Run dev server, view page source, validate with Google Rich Results Test
Expected: PASS - valid Person schema with all fields

- [ ] **Step 4: Commit**

```bash
git add src/components/seo/JsonLdSchema.tsx
git commit -m "seo: enhance Person JSON-LD with complete Schema.org fields"
```

---

### Task 2: Visual Polish - Founder Spotlight (Home Page)

**Files:**
- Modify: `src/components/home/FounderSpotlight.tsx`
- Create: `src/components/home/FounderSpotlight.styles.ts` (extracted styles/constants)

**Interfaces:**
- Consumes: `fadeUp`, `staggerContainer`, `viewportOnce` from motion utilities
- Produces: Enhanced FounderSpotlight component

- [ ] **Step 1: Extract design tokens and constants**

Move `CREDENTIALS`, gradient styles, color values to a constants file for reuse

- [ ] **Step 2: Improve portrait styling**

- Enhance glow effect with layered radial gradients
- Add subtle border animation on hover
- Improve badge positioning and styling

- [ ] **Step 3: Refine typography and spacing**

- Adjust heading sizes for better hierarchy
- Improve line-height and letter-spacing on body text
- Better visual separation between sections

- [ ] **Step 4: Enhance button/interaction states**

- Add micro-animations on button hover/tap
- Improve focus-visible states for accessibility
- Add loading state for external links

- [ ] **Step 5: Test and commit**

```bash
git add src/components/home/FounderSpotlight.tsx src/components/home/FounderSpotlight.styles.ts
git commit -m "design: polish FounderSpotlight visual design on home page"
```

---

### Task 3: Layout Restructure - About Page Hero Section

**Files:**
- Modify: `src/app/about/page.tsx`
- Create: `src/components/about/AboutHero.tsx` (new extracted component)

**Interfaces:**
- Consumes: `Reveal`, `WordReveal`, `Image`, design tokens
- Produces: `AboutHero` component with improved layout

- [ ] **Step 1: Extract hero into separate component**

Move the hero profile card (lines 113-195) to `src/components/about/AboutHero.tsx`

- [ ] **Step 2: Restructure hero layout**

- Change from side-by-side to stacked on mobile with better visual flow
- Add animated background elements (floating particles, gradient orbs)
- Reposition contact badges as a sticky/floating bar on scroll
- Add "Currently Reading / Learning" section

- [ ] **Step 3: Add new visual elements**

- Animated skill rings / progress indicators around portrait
- Subtle scroll-triggered parallax on background glow
- Improved "Open for projects" badge with pulse animation

- [ ] **Step 4: Test responsiveness and commit**

```bash
git add src/app/about/page.tsx src/components/about/AboutHero.tsx
git commit -m "design: restructure About page hero with new layout and animations"
```

---

### Task 4: New Design Elements - Timeline Enhancement

**Files:**
- Modify: `src/app/about/page.tsx`
- Create: `src/components/about/Timeline.tsx` (new extracted component)

**Interfaces:**
- Consumes: `TIMELINE` data, `Reveal`, motion utilities
- Produces: Enhanced `Timeline` component

- [ ] **Step 1: Extract timeline into component**

Move timeline section (lines 199-243) to `src/components/about/Timeline.tsx`

- [ ] **Step 2: Add interactive features**

- Click/tap to expand/collapse each timeline entry
- Add "view project" links for work entries
- Connect timeline rail with animated progress indicator

- [ ] **Step 3: Add new content types**

- Speaking engagements / conferences
- Certifications / awards
- Notable open source contributions

- [ ] **Step 4: Test and commit**

```bash
git add src/app/about/page.tsx src/components/about/Timeline.tsx
git commit -m "feature: enhance timeline with interactions and new content types"
```

---

### Task 5: New Design Elements - Featured Projects Showcase

**Files:**
- Create: `src/components/about/FeaturedProjects.tsx` (new component)
- Modify: `src/app/about/page.tsx` (import and render)

**Interfaces:**
- Consumes: Project data (new), motion utilities, design tokens
- Produces: `FeaturedProjects` component

- [ ] **Step 1: Define project data structure**

```typescript
interface FeaturedProject {
  name: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
  metrics?: { label: string; value: string }[];
  category: 'saas' | 'ai' | 'rust' | '3d' | 'post-production';
}
```

- [ ] **Step 2: Build FeaturedProjects component**

- Grid layout with project cards
- Hover/tap to reveal details
- Filter by category tabs
- Link to GitHub/live demo

- [ ] **Step 3: Add to About page**

Insert between Timeline and Skills Matrix sections

- [ ] **Step 4: Test and commit**

```bash
git add src/components/about/FeaturedProjects.tsx src/app/about/page.tsx
git commit -m "feature: add Featured Projects showcase to About page"
```

---

### Task 6: New Design Elements - Testimonials / Social Proof

**Files:**
- Create: `src/components/about/Testimonials.tsx` (new component)
- Modify: `src/app/about/page.tsx` (import and render)

**Interfaces:**
- Consumes: Testimonial data (new), motion utilities
- Produces: `Testimonials` component

- [ ] **Step 1: Define testimonial data**

```typescript
interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  projectType: string;
}
```

- [ ] **Step 2: Build Testimonials component**

- Carousel/slider with Framer Motion
- Auto-rotate with pause on hover
- Keyboard navigation support
- Schema.org Review markup

- [ ] **Step 3: Add to About page**

Insert near bottom, before CTA section

- [ ] **Step 4: Test and commit**

```bash
git add src/components/about/Testimonials.tsx src/app/about/page.tsx
git commit -m "feature: add testimonials carousel to About page"
```

---

### Task 7: Mobile/Responsive Improvements - Interactive Graphs

**Files:**
- Modify: `src/components/flow/SkillsGraphFlow.tsx`
- Modify: `src/components/flow/DeliveryPipelineFlow.tsx`

**Interfaces:**
- Consumes: `@xyflow/react` (React Flow), touch events
- Produces: Touch-friendly interactive graphs

- [ ] **Step 1: Audit current touch behavior**

Test on mobile viewport - identify drag/pan/zoom issues

- [ ] **Step 2: Add touch handlers**

- Enable touch-drag for node movement
- Add two-finger pan for canvas
- Pinch-to-zoom support
- Larger touch targets for node handles

- [ ] **Step 3: Add mobile-specific UI**

- Floating action button to reset view
- Touch-friendly mini-map/overview
- Simplified node labels on small screens

- [ ] **Step 4: Test on multiple viewports and commit**

```bash
git add src/components/flow/SkillsGraphFlow.tsx src/components/flow/DeliveryPipelineFlow.tsx
git commit -m "mobile: improve touch interactions for interactive graphs"
```

---

### Task 8: Mobile/Responsive Improvements - Global Layout

**Files:**
- Modify: `src/app/about/page.tsx`
- Modify: `src/components/home/FounderSpotlight.tsx`
- Modify: `src/components/about/AboutHero.tsx` (from Task 3)
- Modify: `src/components/about/Timeline.tsx` (from Task 4)

**Interfaces:**
- Consumes: Tailwind breakpoints, container queries
- Produces: Responsive layouts across all breakpoints

- [ ] **Step 1: Audit current breakpoints**

Check all components at 320px, 640px, 768px, 1024px, 1280px

- [ ] **Step 2: Fix layout issues**

- Hero stacks properly on mobile
- Timeline rail moves to left on mobile with better spacing
- Skills grid becomes single column on mobile
- Buttons/links have minimum 44x44px touch targets
- Text remains readable (min 16px body text)

- [ ] **Step 3: Optimize images for mobile**

- Use `next/image` with proper `sizes` attribute
- Add `priority` only for above-fold images
- Consider `quality` reduction for mobile bandwidth

- [ ] **Step 4: Test and commit**

```bash
git add src/app/about/page.tsx src/components/home/FounderSpotlight.tsx src/components/about/AboutHero.tsx src/components/about/Timeline.tsx
git commit -m "mobile: comprehensive responsive fixes across Founder/About sections"
```

---

### Task 9: Final Integration & Validation

**Files:**
- All modified files from Tasks 1-8

**Interfaces:**
- Consumes: All previous task outputs
- Produces: Working build with validated structured data

- [ ] **Step 1: Run full build**

```bash
npm run build
```
Expected: PASS - no TypeScript errors, no build warnings

- [ ] **Step 2: Validate JSON-LD**

- View page source on home and about pages
- Run through Google Rich Results Test
- Run through Schema.org validator

- [ ] **Step 3: Visual regression check**

- Test on Chrome DevTools device toolbar (iPhone, iPad, Desktop)
- Verify all animations run at 60fps
- Check accessibility with axe-core

- [ ] **Step 4: Commit final integration**

```bash
git add -A
git commit -m "feat: complete Founder Profile enhancements - JSON-LD, design, mobile"
```

---

## Summary

This plan breaks the work into 9 focused tasks that can be implemented independently:

| Task | Focus | Files Touched |
|------|-------|---------------|
| 1 | JSON-LD Schema | 1 file |
| 2 | Home Page Polish | 2 files |
| 3 | About Hero Restructure | 2 files |
| 4 | Timeline Enhancement | 2 files |
| 5 | Featured Projects | 2 files |
| 6 | Testimonials | 2 files |
| 7 | Graph Touch Support | 2 files |
| 8 | Global Responsive | 4 files |
| 9 | Integration & Validation | All |

Total: ~17 files created/modified across 9 tasks.

Each task produces a testable, commit-able increment. The plan follows the existing codebase patterns and design system.
