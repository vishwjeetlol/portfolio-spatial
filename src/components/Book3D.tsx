import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import type { Book } from '../data/books';
import { prefersReducedMotion } from '../lib/capability';

/** One shared on-demand Three.js stage. Renders only when something changed (drag, easing, resize). */
const VIEWS = { cover: 0.0, spine: Math.PI / 2 + 0.0, back: Math.PI } as const;
type View = keyof typeof VIEWS;
const W = 2, H = 3, D = 0.38;

function spineTexture(b: Book) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 1024;
  const g = c.getContext('2d')!;
  g.fillStyle = b.spine; g.fillRect(0, 0, 128, 1024);
  g.fillStyle = b.accent; g.fillRect(0, 0, 128, 10); g.fillRect(0, 1014, 128, 10);
  g.save(); g.translate(64, 512); g.rotate(Math.PI / 2);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#f3ead8'; g.font = '700 46px Fraunces, Georgia, serif';
  g.fillText(b.title.toUpperCase().slice(0, 28), 0, -6, 900);
  g.fillStyle = b.accent; g.font = '500 24px Instrument Sans, sans-serif';
  g.fillText('VISHWJEET CHAVAN', 0, 40, 900);
  g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function Stage({ book, view, onFail }: { book: Book; view: View; onFail: (w: string) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ setBook(b: Book): void; setView(v: View): void } | null>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
    } catch (e) { onFail('WebGL context could not be created'); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); // capped DPR
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'stage-canvas';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.1, 9.2);
    scene.add(new THREE.HemisphereLight(0xfff1dc, 0x201410, 1.25));
    const key = new THREE.DirectionalLight(0xffe2b8, 2.6); key.position.set(3, 4, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0x7fe3d8, 1.1); rim.position.set(-5, 1, -4); scene.add(rim);

    const group = new THREE.Group(); scene.add(group);
    const reduce = prefersReducedMotion();
    const loader = new THREE.TextureLoader();
    const disposables: { dispose(): void }[] = [];
    const texCache = new Map<string, THREE.Texture>();
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.9 });
    disposables.push(pageMat);
    let mesh: THREE.Mesh | null = null;
    let cur = { y: -0.6, x: 0.05 }, tgt = { y: 0, x: 0.05 };
    let drag: { px: number; py: number } | null = null;
    let raf = 0, disposed = false, slow = 0, lastT = 0;

    const invalidate = () => { if (!raf && !disposed) raf = requestAnimationFrame(tick); };
    const tick = (now: number) => {
      raf = 0; if (disposed) return;
      const dt = lastT ? now - lastT : 16; lastT = now;
      // runtime guard: sustained slow frames while animating => ask the app to drop to Lite
      if (dt > 90 && dt < 1000) { if (++slow > 8) { onFail('stage was too slow on this device'); return; } } else if (dt < 40) slow = Math.max(0, slow - 1);
      const k = reduce ? 1 : 1 - Math.pow(0.0025, dt / 1000);
      cur.y += (tgt.y - cur.y) * k; cur.x += (tgt.x - cur.x) * k;
      group.rotation.y = cur.y; group.rotation.x = cur.x;
      renderer.render(scene, camera);
      if (drag || Math.abs(tgt.y - cur.y) > 0.0008 || Math.abs(tgt.x - cur.x) > 0.0008) invalidate(); else lastT = 0;
    };

    const buildBook = (b: Book) => {
      if (mesh) { group.remove(mesh); mesh.geometry.dispose(); }
      const load = (url: string) => {
        let t = texCache.get(url);
        if (!t) { t = loader.load(url, invalidate); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texCache.set(url, t); }
        return t;
      };
      const front = new THREE.MeshStandardMaterial({ map: load(b.cover), roughness: 0.55, metalness: 0.02 });
      const back = new THREE.MeshStandardMaterial({ color: new THREE.Color(b.spine).lerp(new THREE.Color(0x000000), 0.2), roughness: 0.7 });
      const sp = spineTexture(b); texCache.set('spine:' + b.slug + Math.random(), sp);
      const spineM = new THREE.MeshStandardMaterial({ map: sp, roughness: 0.6 });
      // +x pages, -x spine, +y top, -y bottom, +z front, -z back
      mesh = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [pageMat, spineM, pageMat, pageMat, front, back]);
      disposables.push(front, back, spineM);
      group.add(mesh); invalidate();
    };

    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.position.z = w / h < 0.8 ? 11.5 : 9.2; camera.updateProjectionMatrix(); invalidate();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    const down = (e: PointerEvent) => { drag = { px: e.clientX, py: e.clientY }; el.setPointerCapture(e.pointerId); invalidate(); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      tgt.y += (e.clientX - drag.px) * 0.011; tgt.x = Math.max(-0.6, Math.min(0.6, tgt.x + (e.clientY - drag.py) * 0.006));
      cur.y = tgt.y; cur.x = tgt.x; drag = { px: e.clientX, py: e.clientY }; invalidate();
    };
    const up = () => { if (!drag) return; drag = null;
      // settle to nearest face-ish angle so the cover/spine read cleanly
      const q = Math.PI / 2; tgt.y = Math.round(tgt.y / q) * q; tgt.x = 0.05; invalidate(); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    const lost = (e: Event) => { e.preventDefault(); onFail('graphics context was lost'); };
    renderer.domElement.addEventListener('webglcontextlost', lost);

    api.current = {
      setBook: (b) => { buildBook(b); tgt.y = 0; cur.y = reduce ? 0 : -0.9; invalidate(); },
      setView: (v) => { tgt.y = VIEWS[v]; invalidate(); },
    };
    buildBook(book);

    return () => { // clean dispose lifecycle
      disposed = true; cancelAnimationFrame(raf); ro.disconnect();
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      if (mesh) mesh.geometry.dispose();
      disposables.forEach((d) => d.dispose()); texCache.forEach((t) => t.dispose());
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { api.current?.setBook(book); }, [book]);
  useEffect(() => { api.current?.setView(view); }, [view, book]);
  return <div ref={host} className="stage-host" role="img" aria-label={`Interactive 3D model of ${book.title}. Drag to rotate.`} />;
}

class Boundary extends Component<{ fallback: ReactNode; onError: (w: string) => void; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch(e: Error) { this.props.onError(e.message || '3D error'); }
  render() { return this.state.bad ? this.props.fallback : this.props.children; }
}

export function Book3D({ book, view, fallback, onFail }: { book: Book; view: View; fallback: ReactNode; onFail: (w: string) => void }) {
  const [failed, setFailed] = useState(false);
  const fail = (w: string) => { setFailed(true); onFail(w); };
  if (failed) return <>{fallback}</>;
  return <Boundary fallback={fallback} onError={fail}><Stage book={book} view={view} onFail={fail} /></Boundary>;
}
export type { View };
