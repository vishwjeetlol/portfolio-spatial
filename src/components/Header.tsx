import { Link } from 'react-router-dom';
import { useGfx } from '../lib/GfxContext';

export function Header({ onPromo }: { onPromo: () => void }) {
  const { pref, setPref, note, tier } = useGfx();
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link to="/" className="brand" aria-label="Vishwjeet Chavan — home">Vishwjeet <em>Chavan</em></Link>
        <nav className="hdr-nav" aria-label="Primary">
          <Link to="/#books">Books</Link>
          <button className="linklike" onClick={onPromo}>▶ Promo</button>
        </nav>
        <div className="mode" title={note}>
          <span className="mode-label">3D Mode:</span>
          <div className="seg" role="group" aria-label="3D mode">
            <button className={pref === 'auto' ? 'on' : ''} aria-pressed={pref === 'auto'} onClick={() => setPref('auto')}>Auto</button>
            <button className={pref === 'lite' ? 'on' : ''} aria-pressed={pref === 'lite'} onClick={() => setPref('lite')}>Lite</button>
          </div>
          <span className={`dot ${tier}`} aria-hidden />
          <span className="sr" role="status">{note}</span>
        </div>
      </div>
    </header>
  );
}
