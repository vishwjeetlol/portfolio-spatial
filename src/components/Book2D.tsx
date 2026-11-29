import { useRef, type CSSProperties } from 'react';
import type { Book } from '../data/books';
import type { View } from './Book3D';

/** Lite cover: plain <img> with CSS perspective tilt. No WebGL, no canvas, compositor-only transforms. */
export function Book2D({ book, view = 'cover', interactive = true, priority = false, className = '' }:
  { book: Book; view?: View; interactive?: boolean; priority?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const set = (rx: number, ry: number, gx: number, gy: number) => {
    const el = ref.current; if (!el) return;
    el.style.setProperty('--rx', rx + 'deg'); el.style.setProperty('--ry', ry + 'deg');
    el.style.setProperty('--gx', gx + '%'); el.style.setProperty('--gy', gy + '%');
  };
  const onMove = (e: React.PointerEvent) => {
    if (!interactive || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => set((0.5 - py) * 12, (px - 0.5) * 16, px * 100, py * 100));
  };
  const off = () => { cancelAnimationFrame(raf.current); set(0, 0, 50, 50); };
  const flip = view === 'back' ? 'is-back' : view === 'spine' ? 'is-spine' : '';
  return (
    <div className={`b2d ${flip} ${className}`} ref={ref} onPointerMove={onMove} onPointerLeave={off}
      style={{ '--accent': book.accent, '--spine': book.spine } as CSSProperties}>
      <div className="b2d-tilt">
        <img src={book.cover} alt={`Cover of ${book.title} by Vishwjeet Chavan`} width={600} height={900}
          loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false} />
        <span className="b2d-glare" aria-hidden />
        <span className="b2d-spine" aria-hidden><i>{book.title}</i></span>
      </div>
    </div>
  );
}
