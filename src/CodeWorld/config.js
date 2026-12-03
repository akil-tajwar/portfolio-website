// ============================================================
//  CODE WORLD — central config. Tweak camera shots here.
// ============================================================
export const BG = "#050507";
export const VIOLET = "#8b5cf6";
export const SOFT = "#a78bfa";

// Station centres (where each 3D scene lives)
export const ST = {
  hero: [0, 0, 0],
  about: [-26, 3, -55],
  skills: [8, 0, -115],
  education: [-24, 4, -175],
  services: [10, 0, -235],
  portfolio: [0, 0, -300],
  contact: [0, 0, -360],
};

// ============================================================
//  CAMERA SHOTS — one per scroll stop (order = page order)
//   pos / look : camera position and the point it looks at
//   fov        : field of view (bigger = wider)
//   shift      : push the subject sideways on screen (+ = right)
//   shiftY     : push the subject up on screen (+ = up)
//   lift       : height the camera arcs to while flying TO this shot
//   el / at    : HTML element id that triggers it, and the fraction
//                (0..1) of that element's height where it is reached
// ============================================================
export const WAYPOINTS = [
  { key: "hero", el: null, pos: [-2, 1.5, 31], look: [4, 0, 0], fov: 42, shift: 0.2, shiftY: 0, lift: 0 },
  { key: "about", el: "about", at: 0.5, pos: [-27, 4, -28], look: [-26, 3, -55], fov: 42, shift: 0.28, shiftY: 0, lift: 6 },
  { key: "skills", el: "skills", at: 0.5, pos: [8, 1, -67], look: [8, 0, -115], fov: 46, shift: 0.24, shiftY: 0, lift: 8 },
  { key: "education", el: "education", at: 0.5, pos: [-24, 5, -148], look: [-24, 4, -175], fov: 42, shift: 0.24, shiftY: 0, lift: 6 },
  { key: "services", el: "services", at: 0.5, pos: [10, 6, -193], look: [10, 0, -235], fov: 46, shift: 0.26, shiftY: 0, lift: 8 },
  { key: "portfolio", el: "portfolio", at: 0.5, pos: [0, 2, -260], look: [0, 0, -300], fov: 40, shift: 0.24, shiftY: 0.31, lift: 8 },
  { key: "contact", el: "contact", at: 0.5, pos: [1, 1, -333], look: [1, 0, -360], fov: 42, shift: 0.24, shiftY: 0, lift: 5 },
];

export const MOUSE_PARALLAX = 0.045;
export const SCROLL_CATCHUP = 0.9;

const w0 = WAYPOINTS[0];
export const store = {
  cam: {
    px: w0.pos[0], py: w0.pos[1], pz: w0.pos[2],
    lx: w0.look[0], ly: w0.look[1], lz: w0.look[2],
    fov: w0.fov, shift: w0.shift, shiftY: w0.shiftY, lift: 0,
  },
  flight: 0, // 0..1, how "in flight" the camera is between two stops
  time: 0, // 0 = hero, 1 = about, 2 = skills, ...
  mouse: { x: 0, y: 0 },
};
// debug: window.__worldStore.cam.px = ... in the console
if (typeof window !== "undefined") window.__worldStore = store;

export const flat = (w) => ({
  px: w.pos[0], py: w.pos[1], pz: w.pos[2],
  lx: w.look[0], ly: w.look[1], lz: w.look[2],
  fov: w.fov, shift: w.shift, shiftY: w.shiftY,
});
// 1 when the camera sits exactly on shot i, 0 when >= 1 shot away
export const prox = (i) => Math.max(0, 1 - Math.abs(store.time - i));