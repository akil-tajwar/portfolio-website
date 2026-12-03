// Decides whether we render the heavy 3D scene or the static image.
// Override for testing: add ?world=on or ?world=off to the URL.
export function detectMode() {
  if (typeof window === "undefined") return "static";
  const q = new URLSearchParams(window.location.search).get("world");
  if (q === "off") return "static";
  const ua = navigator.userAgent || "";
  const mobileUA =
    /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const lowMem = navigator.deviceMemory && navigator.deviceMemory <= 2;
  if (q !== "on" && (mobileUA || coarse || reduced || lowMem)) return "static";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "static";
  } catch {
    return "static";
  }
  return "webgl";
}
