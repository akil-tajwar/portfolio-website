import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { store, MOUSE_PARALLAX, WAYPOINTS } from "./config";

export default function CameraRig() {
  const { camera, size } = useThree();
  const m = useRef({ tx: 0, ty: 0 });
  const last = useRef({ fov: 0, sx: 99, sy: 99, w: 0, h: 0 });
  const v = useMemo(() => ({
    pos: new THREE.Vector3(), look: new THREE.Vector3(), fwd: new THREE.Vector3(),
    right: new THREE.Vector3(), up: new THREE.Vector3(), up0: new THREE.Vector3(0, 1, 0),
  }), []);

  useEffect(() => {
    const onMove = (e) => {
      m.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      m.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, dt) => {
    const c = store.cam, mm = store.mouse, t = state.clock.elapsedTime;
    mm.x = THREE.MathUtils.damp(mm.x, m.current.tx, 3.5, dt);
    mm.y = THREE.MathUtils.damp(mm.y, m.current.ty, 3.5, dt);

    v.pos.set(c.px, c.py + c.lift, c.pz);
    v.look.set(c.lx, c.ly, c.lz);

    const aspect = size.width / size.height;
    if (aspect < 1.25) {
      const k = Math.min(1.6, 1.25 / aspect);
      v.pos.sub(v.look).multiplyScalar(k).add(v.look);
    }

    // Parallax: mouse right -> camera slides left (peering into the scene)
    v.fwd.subVectors(v.look, v.pos);
    const dist = v.fwd.length();
    v.fwd.normalize();
    v.right.crossVectors(v.fwd, v.up0).normalize();
    v.up.crossVectors(v.right, v.fwd).normalize();
    const amp = dist * MOUSE_PARALLAX;
    v.pos.addScaledVector(v.right, -mm.x * amp).addScaledVector(v.up, mm.y * amp * 0.6);
    v.pos.x += Math.sin(t * 0.17) * dist * 0.004;
    v.pos.y += Math.sin(t * 0.23) * dist * 0.003;

    camera.position.copy(v.pos);
    camera.lookAt(v.look);
    // cinematic fly-through: zoom punch + banking while travelling between stops
    const T = store.time, frac = T - Math.floor(T);
    const flight = T > 0 && T < WAYPOINTS.length - 1 ? Math.sin(Math.PI * frac) : 0;
    store.flight = flight;
    const bank = flight * 0.05 * (Math.floor(T) % 2 ? -1 : 1);
    camera.rotateZ(-mm.x * 0.012 + bank);
    const fovNow = c.fov + flight * 9;

    const L = last.current;
    if (Math.abs(L.fov - fovNow) > 0.01 || Math.abs(L.sx - c.shift) > 1e-4 || Math.abs(L.sy - c.shiftY) > 1e-4 || L.w !== size.width || L.h !== size.height) {
      camera.fov = fovNow;
      if (Math.abs(c.shift) > 1e-4 || Math.abs(c.shiftY) > 1e-4) {
        camera.setViewOffset(size.width, size.height, -c.shift * size.width, c.shiftY * size.height, size.width, size.height);
      } else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      L.fov = fovNow; L.sx = c.shift; L.sy = c.shiftY; L.w = size.width; L.h = size.height;
    }
  });
  return null;
}
