# Portfolio

Vite + React 19 + TypeScript + Tailwind v4, with React Flow (`@xyflow/react`), GSAP + ScrollTrigger, Lenis and a hand-written WebGL2 shader.

The page is staged as an interview: a voice orb asks, each section is a stage (`interview.stages` in the content file).

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Where things live

| To change…                          | Edit                                         |
| ----------------------------------- | -------------------------------------------- |
| Any text, links, milestones, labels | `src/content/portfolio.ts` (the only copy file) |
| Colors / fonts                      | `@theme` block in `src/index.css`            |
| Journey step logic (next/prev/keys) | `src/features/journey/useJourneyPlayer.ts`   |
| Node positions / graph shape        | `src/features/journey/layout.ts`             |
| Editable pipeline (add/remove/move) | `src/features/journey/pipeline.ts`           |
| Library panel (grouped milestones)  | `src/features/journey/WorkLibrary.tsx`       |
| How a node / edge / panel looks     | `MilestoneNode.tsx`, `PulseEdge.tsx`, `DetailPanel.tsx` |
| Voice orb look (shader)             | `src/features/orb/orbShader.ts`              |
| Orb behaviour / corner mini orb     | `src/features/orb/VoiceOrb.tsx`, `orbState.ts` |
| Hero typing + scroll dive           | `src/features/hero/useHeroIntro.ts`          |
| Smooth scrolling                    | `src/lib/smoothScroll.ts`                    |
| Page section order                  | `src/App.tsx`                                |

Milestone order in `portfolio.ts` is the order the journey plays first; `journey.categories` groups them in the library panel. Visitors can then remove, reorder and re-add milestones on the canvas. Coordinates are computed automatically.
