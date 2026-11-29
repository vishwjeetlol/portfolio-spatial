import type { Book } from '../data/books';

/** Two retailers. Pothi is ALWAYS rendered; it becomes live the moment `pothiUrl` is set in src/data/books.ts. */
export function PurchaseButtons({ book }: { book: Book }) {
  const pothi = book.pothiUrl?.trim();
  return (
    <div className="buy">
      <a className="btn btn-amz" href={book.amazonUrl} target="_blank" rel="noopener noreferrer">
        <span className="btn-k">Buy on</span><strong>Amazon (International)</strong><small>amazon.com · worldwide shipping &amp; Kindle regions</small>
      </a>
      {pothi ? (
        <a className="btn btn-pothi" href={pothi} target="_blank" rel="noopener noreferrer">
          <span className="btn-k">Buy on</span><strong>Pothi</strong><small>pothi.com</small>
        </a>
      ) : (
        <button className="btn btn-pothi is-soon" aria-disabled="true" onClick={(e) => e.preventDefault()} title="Pothi link will be added soon">
          <span className="btn-k">Buy on</span><strong>Pothi</strong><small>pothi.com · link coming soon</small>
        </button>
      )}
    </div>
  );
}
