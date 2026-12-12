# Portfolio Visual Overhaul

Art direction: cyberpunk brutalism, restrained glassmorphism, atmospheric Three.js lighting, editorial typography, and deliberate motion.

## Working rules

- Work directly on `dev`; do not create feature branches or pull requests unless requested.
- Preserve the existing routes, page content, project destinations, assets, and GLTF hero model.
- Keep React components, types, and utilities in separate focused files.
- Use arrow functions consistently.
- Keep frame-loop animation out of React state; use refs and frame callbacks.
- Verify each phase with a production build and browser checks before marking it complete.
- Commit each verified phase to `dev`.

## Baseline discovered on dev

- React 18, Vite 8, TypeScript 6, Three.js, and React Three Fiber are already installed.
- The hero GLTF scene has been migrated to modular React Three Fiber components.
- The hero model position is currently `[0, 0, -100]`; preserve it unless visual testing proves a change is needed.
- Skills are still rendered as three legacy DOM/CSS carousels.
- Background atmosphere is still represented by legacy CSS orb elements.
- Projects still use a fixed-size legacy DOM carousel.
- Legacy page behavior remains in `js/index.js`; the old skill animation file is `js/slider.js`.

## Task list

### Phase 0: Stabilize the current migration
- [ ] Inspect Vite entry points and remove duplicate or obsolete bootstrapping only after confirming equivalent behavior.
- [ ] Confirm React Three Fiber, Three.js, and TypeScript dependency compatibility.
- [ ] Regenerate and validate the lockfile.
- [ ] Run lint and production build; fix all migration regressions.
- [ ] Verify hero model position, camera framing, and animated pink/blue lights in a browser.

### Phase 1: Three.js visual foundation
- [ ] Add a shared, full-page atmospheric Three.js background layer behind all content.
- [ ] Animate independent cyan, blue, violet, and magenta light fields with slow shader-driven motion.
- [ ] Add subtle pointer response, reduced-motion handling, visibility pausing, and a mobile quality profile.
- [ ] Preserve the hero GLTF scene and existing model interaction.

### Phase 2: Skills experience
- [ ] Replace the legacy DOM/CSS skill rings with a React Three Fiber carousel.
- [ ] Preserve all current skill icons and their ordering/content.
- [ ] Add elliptical depth, active-card emphasis, glass surfaces, edge lighting, and smooth continuous rotation.
- [ ] Add pointer/touch dragging, keyboard-accessible controls, and reduced-motion behavior.
- [ ] Remove the legacy slider script and CSS only after the new experience is verified.

### Phase 3: Website-wide art direction
- [ ] Establish shared design tokens for glass, borders, typography, spacing, and lighting.
- [ ] Refactor navigation and hero composition with a restrained brutalist/editorial hierarchy.
- [ ] Redesign project presentation responsively while preserving all project links and descriptions.
- [ ] Refactor contact surfaces and section transitions into the same visual language.
- [ ] Replace generic blur panels with a varied mix of translucent and solid surfaces.

### Phase 4: Motion, accessibility, and responsive behavior
- [ ] Consolidate motion timing and easing.
- [ ] Add selective scroll reveals without hiding essential content when JavaScript is unavailable.
- [ ] Verify keyboard focus, semantics, contrast, and touch targets.
- [ ] Respect `prefers-reduced-motion` across CSS and Three.js.
- [ ] Verify narrow mobile, tablet, laptop, and wide desktop layouts.

### Phase 5: Performance and release verification
- [ ] Cap device pixel ratio and tune render quality by viewport/device capability.
- [ ] Pause nonessential animation when the page is hidden or the relevant section is offscreen.
- [ ] Dispose owned geometries, materials, and textures; avoid disposing shared cached assets.
- [ ] Verify there are no console errors, broken assets, or navigation regressions.
- [ ] Run lint and production build; inspect deployment output and GitHub Pages paths.
- [ ] Perform browser-based visual and interaction checks before declaring the overhaul complete.

## Progress log

### 2026-12-13
- Added the staged implementation checklist after inspecting the current `dev` branch.
- Implemented the first shader-driven ambient background layer with pointer response, viewport sizing, a CSS fallback, and a low-power render profile. Browser verification is pending.
- Replaced the three legacy DOM skill rings with a lazy-loaded React Three Fiber elliptical carousel. Preserved all 21 existing skill icons, added labels, drag inertia, arrow-key navigation, accessible controls, and reduced-motion behavior. Browser and build verification are pending.
- The hero model, project presentation, navigation, and contact section have not been redesigned yet.
