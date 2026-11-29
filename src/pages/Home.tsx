import { useState } from 'react';
import { Link } from 'react-router-dom';
import { books, AUTHOR } from '../data/books';
import { BookViewer } from '../components/BookViewer';
import { Book2D } from '../components/Book2D';

export function Home({ onPromo }: { onPromo: () => void }) {
  const [i, setI] = useState(0);
  const b = books[i];
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">Five books · {AUTHOR}</p>
          <h1>Music is never <em>only</em> music.</h1>
          <p className="lede">Critical and cultural readings of pop television, internet confession, Delhi jazz, and two landmark hip-hop albums.</p>
          <div className="hero-cta">
            <a className="btn btn-solid" href="#books">Browse the five books</a>
            <button className="btn btn-ghost" onClick={onPromo}>▶ Watch the promo</button>
          </div>
        </div>
        <div className="hero-stage" style={{ ['--accent' as string]: b.accent }}>
          <BookViewer book={b} />
          <div className="picker" role="tablist" aria-label="Choose a book to inspect">
            {books.map((x, n) => (
              <button key={x.slug} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={x.title}>
                <img src={x.cover} alt="" width={60} height={90} loading="lazy" />
              </button>
            ))}
          </div>
          <div className="hero-meta">
            <h2>{b.title}</h2>
            <Link className="btn btn-solid btn-sm" to={`/books/${b.slug}`}>Buy Now</Link>
          </div>
        </div>
      </section>

      <section id="books" className="wrap shelf">
        <h2 className="sec">The catalog</h2>
        <ul className="grid">
          {books.map((x) => (
            <li key={x.slug} className="card" style={{ ['--accent' as string]: x.accent }}>
              <Link to={`/books/${x.slug}`} className="card-cover" aria-label={`${x.title} — details`}><Book2D book={x} /></Link>
              <div className="card-body">
                <p className="tags">{x.tags.join(' · ')}</p>
                <h3>{x.title}</h3>
                <p className="sub">{x.subtitle}</p>
                <p className="short">{x.short}</p>
                <Link className="btn btn-solid" to={`/books/${x.slug}`}>Buy Now</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
