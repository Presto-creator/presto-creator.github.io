# Preston Leigh portfolio: "Circuit"

Dark and animated, built from the old Signal style. A live 3D chip (Three.js, React Three Fiber, Drei) sends
packets along its traces, and one signal trace runs down the whole page (GSAP DrawSVG + MotionPath) lighting each
section as you reach it. The career section is an oscilloscope you can scrub or click, projects filter with GSAP
Flip and open in a Motion modal, and the skills section runs a "diagnostics" sweep. The 3D scene waits until the
page has loaded, so phones stay quick.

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
- `app/src/lib/` holds smooth scrolling (Lenis + GSAP ScrollTrigger), the archive tabs, sound (Howler + Web Audio) and the delayed start for heavy extras.
- Old page links (`aboutme.html`, `ages1216.html`, `ages17present.html`, `otherprojects.html`) redirect to the matching section.

## Tools used

React, TypeScript, Vite, Tailwind CSS, GSAP (ScrollTrigger, SplitText, Flip, MotionPath, DrawSVG, ScrambleText),
Lenis, Motion for React, React Bits ideas, Howler.js + Web Audio API, QR Code Styling, ESLint, Prettier, Playwright
and Lighthouse. Built with Claude Code, following the MotionSites web builder skill files.

Rive is not used: it needs a `.riv` file drawn in Rive's own editor. The MotionSites MCP server was not available
while this was built, so its published skill files were followed instead.

Everything respects the visitor's reduced-motion setting, and the sound is off until they turn it on.
