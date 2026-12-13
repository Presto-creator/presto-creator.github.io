import { getProject, types } from '@theatre/core';

// The hero's opening is a Theatre.js sequence. Its keyframes are written here
// as data (the format Theatre's studio saves), so the site ships the
// lightweight core player only. The hero lets visitors replay or scrub it.

type Key = [position: number, value: number];
const EASE = [0.5, 1, 0.2, 1]; // in-handle x,y / out-handle x,y: an ease-out curve

const keyframes: Record<string, Record<string, Key[]>> = {
  Frame: {
    draw: [
      [0, 0],
      [1.1, 1]
    ]
  },
  Name: {
    y: [
      [0.2, 110],
      [1.3, 0]
    ],
    blur: [
      [0.2, 10],
      [1.1, 0]
    ]
  },
  DimTop: {
    grow: [
      [0.7, 0],
      [1.6, 1]
    ]
  },
  DimSide: {
    grow: [
      [0.9, 0],
      [1.8, 1]
    ]
  },
  Portrait: {
    reveal: [
      [0.6, 0],
      [1.9, 1]
    ],
    tilt: [
      [0.6, -14],
      [2.2, 0]
    ]
  },
  Block: {
    fade: [
      [1.5, 0],
      [2.3, 1]
    ],
    y: [
      [1.5, 24],
      [2.3, 0]
    ]
  },
  Copy: {
    fade: [
      [1.7, 0],
      [2.5, 1]
    ]
  }
};

function buildState() {
  const tracksByObject: Record<string, unknown> = {};
  let n = 0;
  for (const [obj, props] of Object.entries(keyframes)) {
    const trackData: Record<string, unknown> = {};
    const trackIdByPropPath: Record<string, string> = {};
    for (const [prop, keys] of Object.entries(props)) {
      const id = `t${n++}`;
      trackIdByPropPath[JSON.stringify([prop])] = id;
      trackData[id] = {
        type: 'BasicKeyframedTrack',
        __debugName: `${obj}:${prop}`,
        keyframes: keys.map(([position, value], i) => ({
          id: `${id}k${i}`,
          position,
          value,
          connectedRight: i < keys.length - 1,
          handles: EASE,
          type: 'bezier'
        }))
      };
    }
    tracksByObject[obj] = { trackData, trackIdByPropPath };
  }
  return {
    sheetsById: {
      Intro: {
        staticOverrides: { byObject: {} },
        sequence: { type: 'PositionalSequence', length: LENGTH, subUnitsPerUnit: 30, tracksByObject }
      }
    },
    definitionVersion: '0.4.0',
    revisionHistory: []
  };
}

export const LENGTH = 2.6;

const n01 = types.number(0, { range: [0, 1] });
export function createIntro() {
  const project = getProject('Preston portfolio', { state: buildState() });
  const sheet = project.sheet('Intro');
  const objects = {
    Frame: sheet.object('Frame', { draw: n01 }),
    Name: sheet.object('Name', { y: types.number(0), blur: types.number(0) }),
    DimTop: sheet.object('DimTop', { grow: n01 }),
    DimSide: sheet.object('DimSide', { grow: n01 }),
    Portrait: sheet.object('Portrait', { reveal: n01, tilt: types.number(0) }),
    Block: sheet.object('Block', { fade: n01, y: types.number(0) }),
    Copy: sheet.object('Copy', { fade: n01 })
  };
  return { project, sheet, objects };
}
