// Emerald Canopy — Rainforest River Run: every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLANE = {
  /** m/s: below this the wing stops flying and the plane sinks. */
  stallSpeed: 46,
  minSpeed: 38,
  maxSpeed: 118,
  cruiseSpeed: 78,
  /** rad of pitch the stick commands at full deflection. */
  maxPitch: 0.5,
  /** rad of bank the stick commands at full deflection. */
  maxBank: 0.95,
  /** rad/s of heading change at full bank and cruise speed. */
  turnRate: 0.62,
  /** m/s^2 the speed chases its throttle target at. */
  accel: 14,
  decel: 20,
  /** Fuel: 100 units is a full tank; the course takes about two minutes. */
  fuelCapacity: 100,
  fuelBase: 0.2,
  fuelPerThrottle: 0.34,
};

/** The course: ten rings over a rainforest river, then a landing on River Strip. */
export const COURSE = {
  corridor: 320,
  ringCount: 10,
  ringRadius: 30,
  ringFirstZ: 520,
  ringStepZ: 380,
  runwayZ: 4400,
  runwayLength: 580,
  runwayWidth: 46,
  runwayCenterZ: 4690,
  /** Where the canopy ridges start to rise, and where they are at their tallest. */
  wallStart: 200,
  wallFull: 340,
  wallHeight: 165,
  ceiling: 420,
};

export const MISSIONS = [
  { name: 'CANOPY RUN', detail: 'Thread the first five rings over the rainforest' },
  { name: 'RIVER SLALOM', detail: 'Five more rings following the river bends' },
  { name: 'FINAL APPROACH', detail: 'Land on River Strip — gentle and on the strip' },
];

export const SCORE = { ring: 100, landing: 500, fuelPerUnit: 2 };

export const PALETTE = {
  skyTop: '#2e7ea6',
  skyMid: '#9fd8c9',
  skyHorizon: '#e8f3c8',
  sunCore: '#fffbe8',
  sunGlow: '#ffe9a8',
  cloud: '#ffffff',
  ridgeFar: '#4a8a5c',
  ridgeNear: '#2e6b42',
  groundSand: '#7ab648',
  groundRock: '#3f7d3a',
  groundHigh: '#245c30',
  groundHaze: '#a8d8a0',
  runway: '#3a4038',
  runwayLine: '#f5f0e1',
  ringNext: '#ffb02e',
  ringDone: '#58d68d',
  ringTodo: '#ff5a8a',
  planeBody: '#e8483f',
  planeWing: '#fff6e0',
  planeTrim: '#245c30',
  panel: '#1d2e26',
  panelEdge: '#8ad86a',
  text: '#f4fff0',
  muted: '#b8d8b0',
  good: '#58d68d',
  warn: '#ffb02e',
  bad: '#ff5a4e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'emerald-canopy.best';
