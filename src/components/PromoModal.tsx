import { useEffect, useRef, useState } from 'react';

/** Poster-first: no video bytes are requested and nothing plays until the user clicks. */
export function PromoModal({ onClose }: { onClose: () => void }) {
  const [playing, setPlaying] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus(); };
  }, [onClose]);
  useEffect(() => { if (playing) vid.current?.play().catch(() => {}); }, [playing]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Promo film" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-x" onClick={onClose} aria-label="Close promo">✕</button>
        <div className="player">
          {playing ? (
            <video ref={vid} src="/promo.mp4" poster="/promo-poster.png" controls playsInline preload="auto" />
          ) : (
            <button className="poster" onClick={() => setPlaying(true)} aria-label="Play promo film">
              <img src="/promo-poster.png" alt="" />
              <span className="play"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
