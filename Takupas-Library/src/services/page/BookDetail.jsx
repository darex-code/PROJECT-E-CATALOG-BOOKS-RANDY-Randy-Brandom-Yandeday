import React, { useState } from "react";
import { FaUser, FaBuilding, FaCalendarAlt, FaTag, FaHashtag, FaInfoCircle, FaFileAlt, FaShoppingCart, FaBookOpen, FaHeart, FaTrash } from "react-icons/fa";
import "../../CSS/Home.css";

function BookDetail({ book, onClose, isAdmin, onDelete }) {
  const [imageError, setImageError] = useState(false);

  if (!book) {
    return (
      <div className="book-detail-overlay" onClick={onClose}>
        <div className="book-detail-modal">
          <button className="detail-close-btn" onClick={onClose}>
            <span className="close-icon">✕</span>
          </button>
          <div className="error-message">
            <h3>❌ Error</h3>
            <p>Data buku tidak tersedia atau tidak valid.</p>
            <button className="retry-btn" onClick={onClose}>
              Tutup
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleReadSample = () => {
    alert(`📖 Membuka sample untuk "${book.title}"...`);
  };

  const handleAddToWishlist = () => {
    alert(`❤️ "${book.title}" ditambahkan ke wishlist!`);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getStockStatus = (stock) => {
    const stockValue = stock || 0;
    if (stockValue > 10)
      return { text: "Tersedia", class: "in-stock", details: "Siap dikirim" };
    if (stockValue > 0)
      return { text: "Stok Menipis", class: "low-stock", details: "Segera habis" };
    return { text: "Habis", class: "out-of-stock", details: "Stok kosong" };
  };

  const stockStatus = getStockStatus(book.stock);

  // Fungsi untuk mendapatkan URL cover yang valid
const getCoverImageUrl = () => {
  if (!book.cover_url || imageError) return null;
    
    // Jika cover_image adalah URL lengkap
    if (book.cover_url.startsWith('http')) {
      return book.cover_url;
    }
    
    // Jika cover_image adalah path relatif
    if (book.cover_url.startsWith('/')) {
      return book.cover_url;
    }
    
    // Default path ke folder images
    return `/images/books/${book.cover_url}`;
  };

  const cover_url = getCoverImageUrl();
console.log("Book object:", book);
console.log("Cover URL dari database:", book.cover_url);
console.log("URL hasil getCoverImageUrl():", getCoverImageUrl());



  return (
    <div className="book-detail-overlay" onClick={handleOverlayClick}>
      <div className="book-detail-modal">
        <button className="detail-close-btn" onClick={onClose}>
          <span className="close-icon">✕</span>
        </button>

        <div className="book-detail-content">
          {/* Book Cover Section */}
          <div className="book-detail-cover">
            {cover_url ? (
              <img
                src={cover_url}
                alt={book.cover_url || "Book Cover"}
                className="book-cover-image-large"
                onError={handleImageError}
                loading="lazy"
              />
            ) : (
              <div className="book-cover-placeholder-large">
                <span className="book-icon-large">{book.cover_url}</span>
                <div className="book-title-placeholder-large">
                  
                </div>
              </div>
            )}
            <div className={`stock-status-badge ${stockStatus.class}`}>
              {stockStatus.text}
            </div>
            
            {/* Cover Actions untuk Admin */}
            {isAdmin && (
              <div className="cover-actions">
               
              </div>
            )}
          </div>

          {/* Book Information Section */}
          <div className="book-detail-info">
            <h2 className="book-detail-title">
              {book.title || "Judul Tidak Tersedia"}
            </h2>
            <p className="book-detail-author">
              <FaUser /> oleh {book.author || "Penulis Tidak Diketahui"}
            </p>

            <div className="serial-number-display">
              <span className="serial-label"><FaHashtag /> Nomor Seri:</span>
              <span className="serial-value">
                {book.serial_number || "Tidak Tersedia"}
              </span>
            </div>

            {/* Quick Stats */}
            <div className="quick-stats">
              <div className="stat-item">
                <span className="stat-label">Penerbit</span>
                <span className="stat-value">
                  <FaBuilding /> {book.publisher || "Tidak Diketahui"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Tahun</span>
                <span className="stat-value">
                  <FaCalendarAlt /> {book.year || "Tidak Diketahui"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Stok</span>
                <span className={`stat-value ${stockStatus.class}`}>
                  <FaInfoCircle /> {book.stock || 0} unit
                </span>
              </div>
            </div>



            {/* Book Details */}
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label"><FaBookOpen /> Judul Buku</span>
                <span className="detail-value">
                  {book.title || "Tidak Tersedia"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FaUser /> Penulis</span>
                <span className="detail-value">
                  {book.author || "Tidak Diketahui"}
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><FaTag /> Genre</span>
                <span className="detail-value genre-highlight">
                  {book.genre || book.category || "Tidak Diketahui"}
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><FaBuilding /> Penerbit</span>
                <span className="detail-value">
                  {book.publisher || "Tidak Diketahui"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FaCalendarAlt /> Tahun Terbit</span>
                <span className="detail-value">
                  {book.year || "Tidak Diketahui"}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FaHashtag /> Nomor Seri</span>
                <span className="detail-value serial-highlight">
                  {book.serial_number || "Tidak Tersedia"}
                </span>
              </div>
              <div className="detail-item full-width">
                <span className="detail-label"><FaInfoCircle /> Status</span>
                <span
                  className={`detail-value availability-status ${stockStatus.class}`}
                >
                  <span className="status-dot"></span>
                  {stockStatus.text} - {stockStatus.details}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="book-description">
              <h3 className="description-title"><FaFileAlt /> Deskripsi Buku</h3>
              <div className="description-content">
                <p className="description-text">
                  {book.description || "Tidak ada deskripsi untuk buku ini."}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="secondary-action-btn" onClick={handleReadSample}>
                <span className="btn-icon"><FaBookOpen /></span>
                Baca Sample
              </button>

              <button className="wishlist-btn" onClick={handleAddToWishlist}>
                <span className="btn-icon"><FaHeart /></span>
                Wishlist
              </button>

              {isAdmin && (
                <button
                  className="admin-delete-btn"
                  onClick={() => {
                    if (book.id && window.confirm(`Yakin ingin menghapus "${book.title}"?`)) {
                      onDelete(book.id);
                    }
                  }}
                >
                  <span className="btn-icon"><FaTrash /></span>
                  Hapus Buku
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;