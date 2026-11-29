import { lazy, Suspense, useState } from 'react';
import type { Book } from '../data/books';
import { useGfx } from '../lib/GfxContext';
import { Book2D } from './Book2D';
import type { View } from './Book3D';

const Book3D = lazy(() => import('./Book3D').then((m) => ({ default: m.Book3D })));
const VIEWS: View[] = ['cover', 'spine', 'back'];

/** Decides 3D vs Lite. While checking, shows 2D immediately (no blank frame, no lag). */
export function BookViewer({ book }: { book: Book }) {
  const { tier, demote } = useGfx();
  const [view, setView] = useState<View>('cover');
  const lite = <Book2D book={book} view={view} priority className="viewer-2d" />;
  return (
    <div className="viewer">
      <div className="viewer-stage" data-mode={tier === '3d' ? '3d' : 'lite'}>
        {tier === '3d' ? (
          <Suspense fallback={lite}><Book3D book={book} view={view} fallback={lite} onFail={demote} /></Suspense>
        ) : lite}
      </div>
      <div className="viewer-ctl" role="group" aria-label="Inspect book">
        {VIEWS.map((v) => (
          <button key={v} className={v === view ? 'on' : ''} aria-pressed={v === view} onClick={() => setView(v)}>
            {v === 'cover' ? 'Cover' : v === 'spine' ? 'Spine' : 'Back'}
          </button>
        ))}
      </div>
      <p className="viewer-hint">{tier === '3d' ? 'Drag to rotate' : 'Move your pointer over the cover'}</p>
    </div>
  );
}
