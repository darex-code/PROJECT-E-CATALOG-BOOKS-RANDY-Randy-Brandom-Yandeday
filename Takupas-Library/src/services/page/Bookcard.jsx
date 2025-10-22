import React from "react" ;
import { FaUser, FaBuilding, FaCalendarAlt, FaBookOpen } from "react-icons/fa";

function BookCard({ book, onBookClick }) {
  // Validasi book data
  if (!book) {
    return (
      <div className="book-card error">
        <div className="book-card-inner">
          <div className="book-cover-container">
            <div className="book-cover-placeholder error">
              <span className="book-icon"><FaTimes /></span>
              <div className="book-title-placeholder">Data Buku Tidak Valid</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleCardClick = () => {
    if (onBookClick) {
      onBookClick(book);
    }
  };

  const getStockStatus = (stock) => {
    const stockValue = stock || 0;
    if (stockValue > 10) return { text: "Tersedia", class: "in-stock" };
    if (stockValue > 0) return { text: "Stok Menipis", class: "low-stock" };
    return { text: "Habis", class: "out-of-stock" };
  };

  const stockStatus = getStockStatus(book.stock);

  return (
    <div className="book-card" onClick={handleCardClick}>
      <div className="book-card-inner">
        {/* Book Cover */}
        <div className="book-cover-container">
          {book.cover_url ? (
            <img
              src={book.cover_url}
              alt={book.title || "Book Cover"}
              className="book-cover-image"
            />
          ) : (
            <div className="book-cover-placeholder">
              <span className="book-icon"></span>
              <div className="book-title-placeholder">{book.title || "Judul Tidak Tersedia"}</div>
            </div>
          )}
          <div className="book-overlay">
            <span className="view-details-text">Lihat Detail</span>
          </div>
          <div className={`stock-badge ${stockStatus.class}`}>
            {stockStatus.text}
          </div>
        </div>

        {/* Book Info */}
        <div className="book-info">
          <h3 className="book-title">{book.title || "Judul Tidak Tersedia"}</h3>
          <p className="book-author"><FaUser /> oleh {book.author || "Penulis Tidak Diketahui"}</p>

          <div className="book-meta">
            <span className="book-publisher"><FaBuilding /> {book.publisher || "Tidak Diketahui"}</span>
            {book.year && (
              <span className="book-year"><FaCalendarAlt /> {book.year}</span>
            )}
          </div>

          {/* Stock Info */}
          <div className="stock-info">
            Stok: <span className={`stock-count ${stockStatus.class}`}>{book.stock || 0}</span>
          </div>

          {/* Action Buttons */}
          <div className="book-actions">
            <button className="detail-btn" onClick={handleCardClick}>
              <span className="btn-icon"><FaBookOpen /></span>
              Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;