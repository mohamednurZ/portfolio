import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { BOARD, BODIES } from "../data/maverickBoard";

// Real Maverick PCB: outline size and component footprints/positions come from the Altium file.
// Heights are stylized.

type Info = { des: string; footprint: string; desc: string } | null;

function kindColor(des: string): number {
  const p = des.replace(/[0-9_a-z].*$/i, "").toUpperCase();
  if (p.startsWith("MCU") || p === "U" || p.startsWith("IC")) return 0x1b1b1f;
  if (p === "J" || p.startsWith("CON") || p.startsWith("GPS") || p.startsWith("USB") || p.startsWith("SWD") || p.startsWith("PWM") || p.startsWith("SBUS") || p.startsWith("UART") || p.startsWith("MOTOR") || p.startsWith("PWR")) return 0xd9d4c5;
  if (p === "C") return 0xb8895a;
  if (p === "R") return 0x26262b;
  if (p === "L") return 0x3a3f47;
  if (p === "D" || p === "LED") return 0x7ddc9a;
  if (p === "Y" || p.startsWith("HSE") || p.startsWith("LSE") || p === "X") return 0xc9ced6;
  return 0x2f3238;
}

function bodyHeight(w: number, d: number, des: string): number {
  const base = Math.min(w, d) * 0.3 + 0.35;
  const conn = kindColor(des) === 0xd9d4c5;
  return Math.max(0.4, Math.min(conn ? 4.5 : 2.6, conn ? base * 1.6 : base));
}

export function BoardScene({ onHover }: { onHover?: (i: Info) => void }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [info, setInfo] = useState<Info>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 1, 600);
    camera.position.set(70, 85, 95);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(40, 90, 50);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    // Board: rounded rectangle extruded 1.6 mm.
    const w = BOARD.width, h = BOARD.height, r = BOARD.radius;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const boardGeo = new THREE.ExtrudeGeometry(shape, { depth: 1.6, bevelEnabled: false });
    boardGeo.rotateX(-Math.PI / 2);
    boardGeo.translate(0, -1.6, 0);
    const board = new THREE.Mesh(boardGeo, new THREE.MeshStandardMaterial({ color: 0x0f4a33, roughness: 0.55, metalness: 0.1 }));
    group.add(board);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(boardGeo),
      new THREE.LineBasicMaterial({ color: 0xf2a65a, transparent: true, opacity: 0.55 })
    );
    group.add(edges);

    const pickable: THREE.Mesh[] = [];
    const geos: THREE.BufferGeometry[] = [boardGeo];
    const mats: THREE.Material[] = [];
    BODIES.forEach(([x, y, bw, bd, des, fp, , desc]) => {
      const bh = bodyHeight(bw, bd, des);
      const geo = new THREE.BoxGeometry(bw, bh, bd);
      const mat = new THREE.MeshStandardMaterial({ color: kindColor(des), roughness: 0.5, metalness: 0.25 });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, bh / 2, -y);
      m.userData = { des, footprint: fp, desc };
      group.add(m);
      pickable.push(m);
      geos.push(geo);
      mats.push(mat);
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !reduce;
    controls.autoRotateSpeed = 0.9;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = 1.35;

    function resize() {
      const rect = mount!.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = rect.width / Math.max(rect.height, 1);
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hovered: THREE.Mesh | null = null;
    function setHover(m: THREE.Mesh | null) {
      if (hovered === m) return;
      if (hovered) (hovered.material as THREE.MeshStandardMaterial).emissive.setHex(0x000000);
      hovered = m;
      if (m) {
        (m.material as THREE.MeshStandardMaterial).emissive.setHex(0x6a3f12);
        const u = m.userData as { des: string; footprint: string; desc: string };
        setInfo({ des: u.des, footprint: u.footprint, desc: u.desc });
        onHover?.({ des: u.des, footprint: u.footprint, desc: u.desc });
      } else {
        setInfo(null);
        onHover?.(null);
      }
    }
    function onMove(e: PointerEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(pickable, false)[0];
      setHover(hit ? (hit.object as THREE.Mesh) : null);
    }
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerleave", () => setHover(null));

    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(mount);
    let raf = 0;
    function loop() {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      controls.autoRotate = !reduce && !hovered;
      controls.update();
      renderer.render(scene, camera);
    }
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointermove", onMove);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [onHover]);

  return (
    <div className="relative h-full w-full">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-3 pb-3">
        <div className="max-w-full rounded-lg border border-border bg-bg/80 px-3 py-2 text-center text-xs text-text-muted backdrop-blur">
          {info ? (
            <>
              <span className="text-mono font-semibold text-accent">{info.des}</span>
              <span className="text-text-dim"> • {info.footprint}</span>
              {info.desc && <span className="block text-text-muted">{info.desc}</span>}
            </>
          ) : (
            "Maverick flight controller • drag to rotate, hover a part"
          )}
        </div>
      </div>
    </div>
  );
}
