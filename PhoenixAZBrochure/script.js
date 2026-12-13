// All about Phoenix, AZ! — slideshow, section highlighting, scroll reveals
// and the weather widget. No libraries needed.
document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero slideshow: crossfades between photos every 5 seconds ---------- */
const photos = [
  'https://www.tripsavvy.com/thmb/NbvbJR3hkmwQFpxvMUJsDBsYZ_k=/960x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1138165502-1daa3ff05ff54d2dadb274ae52c27f14.jpg',
  'https://s20426.pcdn.co/wp-content/uploads/2018/05/iStock-480594075-1600x800.jpg',
  'https://www.somoseo.com/wp-content/uploads/2019/02/about-somoseo.jpg',
  'https://cdn.wallpapersafari.com/56/10/4gunsO.jpg'
];
const SLIDE_TIME = 5000;

function startSlideshow() {
  const box = document.querySelector('.slides');
  if (!box) return;
  const first = box.querySelector('.slide');
  const slides = [first];

  // Load the other photos in the background; skip any that fail to load.
  photos.slice(1).forEach(src => {
    const img = new Image();
    img.className = 'slide';
    img.alt = '';
    img.decoding = 'async';
    img.onload = () => {
      box.appendChild(img);
      slides.push(img);
    };
    img.src = src;
  });
  first.addEventListener('error', () => first.classList.remove('is-on'));

  if (reduceMotion) return;
  let current = 0;
  setInterval(() => {
    if (slides.length < 2 || document.hidden) return;
    slides[current].classList.remove('is-on');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-on');
  }, SLIDE_TIME);
}

/* ---------- Highlight the nav button for the section on screen ---------- */
function trackSections() {
  const links = [...document.querySelectorAll('.navtop a')];
  const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const seen = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        const link = byId.get(entry.target.id);
        if (link) {
          link.classList.add('is-active');
          link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  byId.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) seen.observe(el);
  });
}

/* ---------- Fade sections in as they scroll into view ---------- */
function revealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px' }
  );
  items.forEach(el => io.observe(el));
}

/* ---------- Hide photos whose source no longer loads ---------- */
function hideBrokenImages() {
  document.querySelectorAll('main img').forEach(img => {
    const hide = () => {
      img.classList.add('is-missing');
      img.closest('figure')?.classList.add('is-missing');
    };
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener('error', hide);
  });
}

/* ---------- Weather widget (thanks to https://weatherwidget.io/) ---------- */
function loadWeather() {
  if (document.getElementById('weatherwidget-io-js')) return;
  const js = document.createElement('script');
  js.id = 'weatherwidget-io-js';
  js.src = 'https://weatherwidget.io/js/widget.min.js';
  js.async = true;
  document.body.appendChild(js);
}

startSlideshow();
trackSections();
revealOnScroll();
hideBrokenImages();
loadWeather();
