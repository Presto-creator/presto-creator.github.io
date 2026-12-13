// Writes the small animated icons used on the page as Lottie JSON files.
// They are drawn from code so the site needs no design tool or asset store.
// Run: node scripts/make-lottie.mjs
import fs from 'node:fs';

const INK = [0.06, 0.09, 0.16, 1];
const BLUE = [0.14, 0.27, 1, 1];
const S = 120;
const FR = 60;

const k = v => ({ a: 0, k: v });
const anim = (frames, ease = true) => ({
  a: 1,
  k: frames.map(([t, s], i) => ({
    t,
    s: Array.isArray(s) ? s : [s],
    ...(i < frames.length - 1 && ease ? { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } } : {})
  }))
});
const tr = (extra = {}) => ({
  ty: 'tr',
  p: k([0, 0]),
  a: k([0, 0]),
  s: k([100, 100]),
  r: k(0),
  o: k(100),
  sk: k(0),
  sa: k(0),
  ...extra
});
const stroke = (c, w) => ({ ty: 'st', c: k(c), o: k(100), w: k(w), lc: 2, lj: 2 });
const fill = c => ({ ty: 'fl', c: k(c), o: k(100), r: 1 });
const ellipse = (x, y, d) => ({ ty: 'el', p: k([x, y]), s: k([d, d]) });
const rect = (x, y, w, h, r = 0) => ({ ty: 'rc', p: k([x, y]), s: k([w, h]), r: k(r) });
const path = (pts, closed = false) => ({
  ty: 'sh',
  ks: k({ c: closed, v: pts, i: pts.map(() => [0, 0]), o: pts.map(() => [0, 0]) })
});
const group = (items, t = {}) => ({ ty: 'gr', it: [...items, tr(t)] });
const layer = (name, shapes, ks = {}, ind = 1) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: name,
  sr: 1,
  ip: 0,
  op: FR,
  st: 0,
  bm: 0,
  ks: { o: k(100), r: k(0), p: k([S / 2, S / 2, 0]), a: k([0, 0, 0]), s: k([100, 100, 100]), ...ks },
  shapes
});
const doc = (nm, layers, op = FR) => ({ v: '5.7.4', fr: 30, ip: 0, op, w: S, h: S, nm, ddd: 0, assets: [], layers });

// Gear: a toothed ring turning one tooth per loop, so the loop is seamless.
const teeth = Array.from({ length: 8 }, (_, i) => group([rect(0, -34, 14, 16, 3), fill(INK)], { r: k(i * 45) }));
const gear = doc('gear', [
  layer('hub', [group([ellipse(0, 0, 14), fill(BLUE)])], {}, 1),
  layer(
    'gear',
    [group([ellipse(0, 0, 54), stroke(INK, 10)]), ...teeth],
    {
      r: anim(
        [
          [0, 0],
          [FR, 45]
        ],
        false
      )
    },
    2
  )
]);

// Pulse: a heartbeat line that draws in and out.
const beat = [
  [-48, 0],
  [-22, 0],
  [-14, -22],
  [-4, 26],
  [6, -34],
  [14, 0],
  [48, 0]
];
const pulse = doc('pulse', [
  layer('beat', [
    group([
      path(beat),
      stroke(BLUE, 7),
      {
        ty: 'tm',
        s: anim([
          [0, 0],
          [20, 0],
          [FR, 100]
        ]),
        e: anim([
          [0, 0],
          [40, 100],
          [FR, 100]
        ]),
        o: k(0),
        m: 1
      }
    ])
  ]),
  layer(
    'base',
    [
      group([
        path([
          [-48, 0],
          [48, 0]
        ]),
        { ...stroke(INK, 3), o: k(25) }
      ])
    ],
    {},
    2
  )
]);

// Neuron: three nodes that light up in turn, joined by links.
const nodes = [
  [-30, 22],
  [0, -28],
  [30, 22]
];
const neuron = doc('neuron', [
  ...nodes.map(([x, y], i) =>
    layer(
      `n${i}`,
      [group([ellipse(x, y, 20), fill(i === 1 ? BLUE : INK)])],
      {
        s: anim([
          [0, [100, 100, 100]],
          [10 + i * 14, [100, 100, 100]],
          [18 + i * 14, [125, 125, 100]],
          [30 + i * 14, [100, 100, 100]],
          [FR, [100, 100, 100]]
        ]),
        a: k([x, y, 0]),
        p: k([S / 2 + x, S / 2 + y, 0])
      },
      i + 1
    )
  ),
  layer('links', [group([path([...nodes, nodes[0]], true), stroke(INK, 4)])], {}, 4)
]);

for (const [name, json] of Object.entries({ gear, pulse, neuron })) {
  fs.writeFileSync(`app/src/lottie/${name}.json`, JSON.stringify(json));
}
console.log('wrote gear, pulse, neuron');
