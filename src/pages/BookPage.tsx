import { Link, useParams } from 'react-router-dom';
import { getBook, books, AUTHOR } from '../data/books';
import { BookViewer } from '../components/BookViewer';
import { PurchaseButtons } from '../components/PurchaseButtons';
import { useEffect } from 'react';

export function BookPage() {
  const { slug } = useParams();
  const b = getBook(slug);
  useEffect(() => { if (b) document.title = `${b.title} — ${AUTHOR}`; return () => { document.title = `${AUTHOR} — Five Books`; }; }, [b]);
  if (!b) return <div className="wrap notfound"><h1>Book not found</h1><Link className="btn" to="/">Back to the catalog</Link></div>;
  const others = books.filter((x) => x.slug !== b.slug);
  return (
    <article className="wrap book" style={{ ['--accent' as string]: b.accent }}>
      <Link to="/#books" className="back">← All books</Link>
      <div className="book-grid">
        <div className="book-stage"><BookViewer key={b.slug} book={b} /></div>
        <div className="book-info">
          <p className="eyebrow">{b.tags.join(' · ')}</p>
          <h1>{b.title}</h1>
          <p className="sub">{b.subtitle}</p>
          <p className="byline">by {AUTHOR} · ISBN {b.isbn}</p>
          <h2 className="mini">Summary</h2>
          <p className="desc">{b.description}</p>
          <h2 className="mini">Choose where to buy</h2>
          <PurchaseButtons book={b} />
        </div>
      </div>
      <h2 className="sec small">More from the catalog</h2>
      <ul className="more">
        {others.map((x) => <li key={x.slug}><Link to={`/books/${x.slug}`}><img src={x.cover} alt={x.title} loading="lazy" width={120} height={180} /></Link></li>)}
      </ul>
    </article>
  );
}
