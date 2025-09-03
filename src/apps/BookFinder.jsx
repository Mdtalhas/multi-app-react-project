import React, { useState } from 'react';

export default function BookFinder() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchBooks = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setError('Please enter a book title to search.');
      setBooks([]);
      return;
    }
    setLoading(true);
    setError(null);
    setBooks([]);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(trimmed)}`
      );
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      if (data.docs && data.docs.length > 0) {
        setBooks(data.docs.slice(0, 30));
      } else {
        setError('No books found for that title.');
      }
    } catch {
      setError('Failed to fetch books. Please try again.');
    }
    setLoading(false);
  };

  const getCoverUrl = (cover_i) =>
    cover_i
      ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`
      : 'https://via.placeholder.com/128x193?text=No+Cover';

  return (
    <div style={{ maxWidth: 800, margin: 'auto', padding: '0 1rem' }}>
      <h1 style={{ textAlign: 'center' }}>Book Finder</h1>
      <p style={{ textAlign: 'center' }}>Search books by title and explore details.</p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: 16,
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <input
          type="text"
          placeholder="Enter book title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchBooks()}
          aria-label="Book title input"
          style={{
            flexGrow: 1,
            minWidth: 200,
            maxWidth: 400,
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={searchBooks}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: 'none',
            backgroundColor: '#4f46e5',
            color: 'white',
            cursor: 'pointer',
            minWidth: 100,
          }}
          aria-label="Search books"
        >
          Search
        </button>
      </div>

      {loading && <p style={{ textAlign: 'center' }}>Loading books...</p>}

      {error && (
        <p style={{ color: 'red', textAlign: 'center', marginTop: 16 }}>{error}</p>
      )}

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {books.map((book) => (
          <li
            key={book.key}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 2px 5px rgb(0 0 0 / 0.1)',
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'default',
            }}
            title={book.title}
          >
            <img
              src={getCoverUrl(book.cover_i)}
              alt={`Cover of ${book.title}`}
              style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
              loading="lazy"
            />
            <div style={{ padding: '0.5rem', flexGrow: 1 }}>
              <h3
                style={{
                  fontSize: '1rem',
                  margin: '0 0 0.5rem 0',
                  lineHeight: '1.2',
                  minHeight: '2.4rem',
                }}
              >
                {book.title}
              </h3>
              <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem', color: '#555' }}>
                {book.author_name ? book.author_name.join(', ') : 'Unknown Author'}
              </p>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#777' }}>
                First published: {book.first_publish_year || 'N/A'}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
