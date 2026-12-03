// GSAP ScrollTrigger + Lenis -> camera choreography.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { WAYPOINTS, store, flat, SCROLL_CATCHUP } from "./config";
import { setLenis } from "./scroll";

gsap.registerPlugin(ScrollTrigger);

export function setupScrollCamera() {
  // ---------- Lenis smooth scrolling, driven by GSAP's ticker ----------
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  setLenis(lenis);
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // ---------- One master timeline: shot 0 -> 1 -> 2 ... ----------
  const cam = store.cam;
  const tl = gsap.timeline({ paused: true, onUpdate: () => { store.time = tl.time(); } });
  for (let i = 1; i < WAYPOINTS.length; i++) {
    const from = flat(WAYPOINTS[i - 1]);
    const to = flat(WAYPOINTS[i]);
    const lift = WAYPOINTS[i].lift || 0;
    tl.fromTo(cam, from, { ...to, duration: 1, ease: "power2.inOut", immediateRender: false }, i - 1);
    tl.fromTo(cam, { lift: 0 }, { lift, duration: 0.5, ease: "sine.out", immediateRender: false }, i - 1);
    tl.fromTo(cam, { lift }, { lift: 0, duration: 0.5, ease: "sine.in", immediateRender: false }, i - 0.5);
  }

  // ---------- Map HTML sections -> scroll positions ----------
  let anchors = [];
  const compute = () => {
    const vh = window.innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    anchors = WAYPOINTS.map((w, i) => {
      if (i === 0 || !w.el) return 0;
      let el = document.getElementById(w.el);
      let at = w.at ?? 0.5;
      if (!el && w.fallback) { el = document.getElementById(w.fallback.el); at = w.fallback.at; }
      if (!el) return null;
      const top = el.getBoundingClientRect().top + window.scrollY;
      return Math.min(max, Math.max(0, top + el.offsetHeight * at - vh * 0.5));
    });
    // fill gaps + keep strictly ascending
    for (let i = 1; i < anchors.length; i++) {
      if (anchors[i] == null) anchors[i] = anchors[i - 1] + 200;
      anchors[i] = Math.max(anchors[i], anchors[i - 1] + 40);
    }
  };
  const timeFromScroll = (y) => {
    if (y <= anchors[0]) return 0;
    for (let i = 0; i < anchors.length - 1; i++) {
      if (y < anchors[i + 1]) return i + (y - anchors[i]) / (anchors[i + 1] - anchors[i]);
    }
    return anchors.length - 1;
  };

  const driver = { t: 0 };
  const sync = (instant) => {
    const target = timeFromScroll(window.scrollY);
    if (instant) {
      driver.t = target;
      tl.time(target);
    } else {
      gsap.to(driver, {
        t: target, duration: SCROLL_CATCHUP, ease: "power3.out", overwrite: true,
        onUpdate: () => tl.time(driver.t),
      });
    }
  };

  const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: () => sync(false) });
  const onRefresh = () => { compute(); sync(true); };
  ScrollTrigger.addEventListener("refresh", onRefresh);
  compute();
  sync(true);

  // layout can shift while images/fonts load -> refresh a few times
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  document.fonts?.ready.then(refresh);
  const timers = [setTimeout(refresh, 600), setTimeout(refresh, 1800)];

  return () => {
    timers.forEach(clearTimeout);
    window.removeEventListener("load", refresh);
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    st.kill();
    tl.kill();
    gsap.ticker.remove(tick);
    lenis.destroy();
    setLenis(null);
  };
}
