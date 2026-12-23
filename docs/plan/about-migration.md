# About Migration

## Goals & Acceptance

- `/about` presents the profile, technical practices, Yunnan roots, and principles from `../YUN/src/app/about`, with the original portrait and Xuanwei illustration.
- The first viewport uses the existing `/contacts` WebGL scene, typography, and entry effect. The content below scrolls in normal flow and has sufficient contrast against the scene.
- About is marked active in the storytelling menu. Navigating between About and Contact retains the scene; returning to Home or a case uses the existing scene transition. The fixed Contact layout remains unchanged.
- On animated navigation, outgoing copy fades before the scene starts changing and stays hidden until the route commits.

## Phases & Data Flow

1. **Content and metadata** — Add `app/(storytelling)/about/page.tsx` for metadata and `components/noomo/about/` for the responsive profile layout and content. Verify the canonical URL, profile sections, and image attributes in the prerendered HTML.
2. **Shared scene and navigation** — Extract the contact scene state and entry fade from `ContactsPage` into a shared wrapper. Route `/about` through the existing storytelling shell, bootstrap, and menu. The store identifies About separately for navigation while sending the same contact transition to WebGL. Clear case video and frost when the contact scene takes over.
3. **Verification** — Format/lint affected files and run a targeted Next build for About, Contact, and Home. Inspect the generated HTML without starting a server. With browser and server permission, check direct entry and Home/case → About → Home round trips, Contact ↔ About, back/forward, menu focus/scroll lock, and small-screen wrapping/scrolling.

## Risks & Rollback

- The current storytelling preloader and 3D scene remain shared; rendering the route does not validate GPU behavior. Background and layout keep long copy separate from the moving scene.
- Browser-only interaction checks need explicit permission. Revert the migration commit to remove the About route and restore the previous contact entry code; no data or asset migration is needed.

## Verification Results

- Targeted production build (including TypeScript) passed for `/`, `/about`, `/contacts`, and the case pages. Targeted formatting and lint passed; the shell retains four pre-existing lint warnings.
- Prerendered HTML confirms the About profile, images, canonical metadata, Contact link, and canvas shell. The early bootstrap was exercised on `/about`, `/about/`, the existing storytelling routes, and non-storytelling controls.
- Browser and server were not started. Responsive layout, GPU rendering, and navigation timing were not verified interactively.
