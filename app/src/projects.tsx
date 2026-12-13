import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useSmoothScroll, useInitialHash } from './lib/smooth';
import Nav, { type NavLink } from './components/Nav';
import OlderWork from './components/OlderWork';
import Archive from './components/Archive';
import Contact from './components/Contact';
import './styles.css';

const links: NavLink[] = [
  ['index.html', 'Home'],
  ['#highlights', 'Highlights'],
  ['#archive', 'All projects'],
  ['#contact', 'Contact']
];

// A separate page for older class, personal and early projects, so the home
// page can stay focused on current work.
function OlderProjects() {
  useSmoothScroll();
  useInitialHash();
  return (
    <>
      <Nav links={links} home="index.html" />
      <main>
        <section id="top" className="pt-32 pb-8 md:pt-40">
          <div className="wrap">
            <a
              href="index.html#work"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-mute hover:text-acc"
            >
              <span aria-hidden="true">←</span> Back to the main site
            </a>
            <h1 className="mt-4 text-[clamp(2.6rem,7vw,4.8rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
              Older projects
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 md:text-xl">
              Projects from school and before: C++ and Java programs, web pages, early Roblox and Unity games, and work
              outside of code. For my current work, see the{' '}
              <a className="text-acc underline underline-offset-4" href="index.html#work">
                main page
              </a>
              .
            </p>
          </div>
        </section>
        <OlderWork />
        <Archive />
        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <OlderProjects />
  </StrictMode>
);
