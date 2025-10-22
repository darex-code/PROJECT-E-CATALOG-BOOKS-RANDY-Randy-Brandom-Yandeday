import React, { useState, useEffect } from 'react';
import API from '../api/api';
import BookCard from './Bookcard';
import BookDetail from './BookDetail';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await API.get('/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (book) => {
    setSelectedBook(book);
  };

  const handleCloseDetail = () => {
    setSelectedBook(null);
  };

  const filteredBooks = books.filter(book => {
    if (filter === 'available') return book.stock > 0;
    if (filter === 'unavailable') return book.stock === 0;
    return true;
  });

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <div className="book-list-page">
      <div className="page-header">
        <h1>All Books</h1>
        <p>Browse our complete collection</p>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Books ({books.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'available' ? 'active' : ''}`}
          onClick={() => setFilter('available')}
        >
          Available ({books.filter(b => b.stock > 0).length})
        </button>
        <button 
          className={`filter-btn ${filter === 'unavailable' ? 'active' : ''}`}
          onClick={() => setFilter('unavailable')}
        >
          Out of Stock ({books.filter(b => b.stock === 0).length})
        </button>
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {filteredBooks.map(book => (
          <BookCard 
            key={book.id} 
            book={book} 
            onBookClick={handleBookClick}
          />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="no-books">
          <p>No books found with the current filter.</p>
        </div>
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <BookDetail 
          book={selectedBook} 
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
};

export default BookList;