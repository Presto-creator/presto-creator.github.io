# Preston Leigh portfolio: final version

One site that combines the three round-2 styles: Circuit's dark look and motion, Blueprint's clean layout, and
Quest's interactive format, without the themed extras. The order is built to sell the work first:

1. **Hero:** name, a one-line summary, and four quick facts (Medtronic, UW–Stout honors degree, Georgia Tech AI
   master's, hackathon leadership) beside an interactive 3D chip (Three.js, React Three Fiber, Drei).
2. **Selected projects:** a project viewer with a filter (GSAP Flip), arrow-key and button navigation, and a
   scrolling strip of every featured project. Project text is unchanged.
3. **Experience:** most recent first, with a line that draws as you scroll.
4. **About:** portrait, story and counters.
5. **Skills:** pick a skill to see which projects used it.
6. **All projects:** the full archive in three tabs.
7. **Contact:** email, LinkedIn, GitHub, résumé and a QR contact card.

## Run it

```bash
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # type-checks, then writes index.html + static/ at the repo root
```

GitHub Pages serves the built `index.html` and `static/` straight from the branch, so always run
`npm run build` and commit the result after changing anything in `app/`.

## Check it

```bash
npm run lint            # ESLint
npm run format:check    # Prettier (npm run format to fix)
npm test                # Playwright, desktop + phone; run npm run build first
npm run lighthouse      # phone scores; add -- --desktop for desktop
```

## Where things live

- `app/src/data.ts` holds every project, milestone and stat. The project text is unchanged from the old site.
- `app/src/components/` holds one file per section.
- `app/src/lib/` holds smooth scrolling (Lenis + GSAP ScrollTrigger), the archive tabs and the delayed start for the 3D scene.
- Old page links (`aboutme.html`, `ages1216.html`, `ages17present.html`, `otherprojects.html`) redirect to the matching section.

## Tools used

React, TypeScript, Vite, Tailwind CSS, GSAP (ScrollTrigger, SplitText, Flip, MotionPath, DrawSVG, ScrambleText),
Lenis, Motion for React, React Bits ideas, Three.js, React Three Fiber, Drei, QR Code Styling, ESLint, Prettier,
Playwright and Lighthouse. Built with Claude Code, following the MotionSites web builder skill files.

Rive is not used: it needs a `.riv` file drawn in Rive's own editor. The MotionSites MCP server was not available
while this was built, so its published skill files were followed instead.

Sound, Theatre.js, dotLottie and Howler were dropped from this version to keep it focused.

Everything respects the visitor's reduced-motion setting.
