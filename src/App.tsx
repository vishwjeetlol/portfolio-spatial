import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { PromoModal } from './components/PromoModal';
import { Home } from './pages/Home';
import { BookPage } from './pages/BookPage';
import { AUTHOR } from './data/books';

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  const [promo, setPromo] = useState(false);
  return (
    <>
      <ScrollTop />
      <a className="skip" href="#main">Skip to content</a>
      <Header onPromo={() => setPromo(true)} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home onPromo={() => setPromo(true)} />} />
          <Route path="/books/:slug" element={<BookPage />} />
          <Route path="*" element={<div className="wrap notfound"><h1>Page not found</h1><Link className="btn" to="/">Back to the catalog</Link></div>} />
        </Routes>
      </main>
      <footer className="foot"><div className="wrap">
        <span>© {new Date().getFullYear()} {AUTHOR}</span>
        <span>Books on music, media and culture.</span>
      </div></footer>
      {promo && <PromoModal onClose={() => setPromo(false)} />}
    </>
  );
}
