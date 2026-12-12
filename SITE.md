# Portfolio site: how it works

The page is a small React app in `app/`, animated with GSAP (ScrollTrigger + SplitText),
smooth-scrolled with Lenis, and using components from React Bits (`app/src/reactbits/`).

All words, links and projects live in one file: `app/src/data.js`. Edit that to change content.

## Run it on your computer

```bash
npm install
npm run dev        # live preview at the address it prints
```

## Publish it

```bash
npm run build      # writes index.html and static/ at the repository root
```

Commit the result. GitHub Pages serves `index.html` from the root, so no extra setup is needed.
The old page names (aboutme.html, ages17present.html, ages1216.html, otherprojects.html) now
forward to the matching section of the new page, so old links keep working.

To preview this branch live before merging: repository Settings → Pages → Branch → pick this
branch and `/ (root)`, then switch it back to `main` when you are done.

React Bits components are by David Haz (MIT + Commons Clause).
