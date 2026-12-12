# Portfolio Visual Overhaul

Art direction: cyberpunk brutalism, sculptural glassmorphism, atmospheric Three.js lighting, editorial typography, and deliberate motion.

## Working rules

- Work directly on `dev`; do not create feature branches or pull requests unless requested.
- Preserve existing routes, project content, destinations, assets, and the GLTF hero model.
- Keep React components, types, and utilities in separate focused files.
- Use arrow functions consistently.
- Keep frame-loop animation out of React state.
- A task is complete only after browser verification, not merely because code exists.
- Commit meaningful implementation milestones to `dev`.

## Audit findings: 2026-12-13

- The previous carousel implementation was React Three Fiber, but every card loaded a remote Devicon SVG through `useLoader`. All cards shared a Suspense boundary, so one failed external asset request could prevent the whole scene from rendering. There was no per-card asset fallback.
- The previous card composition was a thin box, a colored tile, a remote icon plane, and a text label. It did not create the intended designed 3D installation.
- The background shader existed, but its light fields moved only a few percent of the viewport at a very slow rate. The original CSS orb elements were commented out, so there was no independent CSS orb animation to fall back to.
- The navigation, hero, projects, and contact sections were still mostly the legacy layout. The earlier implementation did not deliver the requested site-wide art direction.
- The prior GitHub Actions run for `2abd3f9` failed at lint with 8 errors, so its production build was skipped. Later commits were repeatedly cancelled by the workflow's concurrency setting.
- The repository contains reusable JS and TypeScript SVG logos at `images/icons/js.svg` and `images/icons/ts.svg`, plus project preview images and the existing GLTF model assets.

## Implementation now on dev

- Replaced external icon dependencies with generated local CanvasTextures for all 21 skills, using individual marks and technology-specific accent colors.
- Reused the repository's existing JavaScript and TypeScript SVG logos as overlays on those skill artworks.
- Reworked skill cards with layered translucent materials, accent framing, depth scaling, and active-card emphasis. Increased ring rotation speed.
- Increased shader field drift, added additional independently moving fields, and introduced stronger refraction-like bands and caustic highlights.
- Added a new site-wide visual layer and an editorial hero introduction. Existing sections and project content remain in place.
- Updated the intersection loaders to avoid synchronous state updates and corrected lint formatting errors found in the prior CI run.

## Verification status

No checklist item below is considered complete until the actual browser output has been inspected. In this session, the GitHub repository API is available, but no browser automation or local repository runtime is attached. The public portfolio URL was also inaccessible to the available page viewer. Therefore, screenshots, visual asset loading, pointer behavior, responsive behavior, console output, and actual GLTF framing remain unverified.

## Task list

### Phase 0: Stabilize the current migration
- [ ] Inspect Vite entry points and remove duplicate or obsolete bootstrapping only after confirming equivalent behavior.
- [ ] Confirm React Three Fiber, Three.js, and TypeScript dependency compatibility.
- [ ] Regenerate and validate the lockfile.
- [ ] Run lint and production build; fix all migration regressions.
- [ ] Verify hero model position, camera framing, and animated pink/blue lights in a browser.

### Phase 1: Three.js visual foundation
- [ ] Verify the full-page atmospheric Three.js background and its stacking behind content.
- [ ] Verify independent cyan, blue, violet, and magenta light fields visibly move in the browser.
- [ ] Verify pointer response, reduced-motion handling, visibility pausing, and mobile quality profile.
- [ ] Verify the hero GLTF scene and existing model interaction.

### Phase 2: Skills experience
- [ ] Verify the React Three Fiber carousel renders all 21 skill cards.
- [ ] Verify every skill card displays its generated artwork and available repository logo assets.
- [ ] Verify elliptical depth, active-card emphasis, glass surfaces, edge lighting, and continuous rotation.
- [ ] Verify pointer/touch dragging, keyboard controls, and reduced-motion behavior.
- [ ] Remove legacy slider files only after browser verification.

### Phase 3: Website-wide art direction
- [ ] Verify the navigation and editorial hero composition at desktop and mobile widths.
- [ ] Verify project presentation responsively while preserving project links and descriptions.
- [ ] Verify contact surfaces and section transitions.
- [ ] Review the mix of translucent and solid surfaces for a coherent brutalist/glass identity.

### Phase 4: Motion, accessibility, and responsive behavior
- [ ] Consolidate motion timing and easing.
- [ ] Verify scroll behavior, keyboard focus, semantics, contrast, and touch targets.
- [ ] Verify `prefers-reduced-motion` across CSS and Three.js.
- [ ] Verify narrow mobile, tablet, laptop, and wide desktop layouts.

### Phase 5: Performance and release verification
- [ ] Verify device pixel ratio and render quality on representative devices.
- [ ] Verify nonessential animation pauses when hidden or offscreen.
- [ ] Verify owned geometries, materials, and textures are disposed correctly.
- [ ] Verify there are no console errors, broken assets, or navigation regressions.
- [ ] Run lint and production build; inspect deployment output and GitHub Pages paths.
- [ ] Capture before/after browser screenshots and complete interaction checks.

