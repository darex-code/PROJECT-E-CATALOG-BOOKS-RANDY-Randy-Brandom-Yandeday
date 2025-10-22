import React, { useState, useEffect, useCallback } from "react";
import API from "../api/api";
import "../../CSS/Home.css";
import BookCard from './Bookcard';
import BookDetail from './BookDetail';
import AdminPanel from "./adminpanel";

import Loader from "./Loading";
import TextPressure from "./Presure";
import { FaBook, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaSmile, FaSearch, FaFilter, FaHeart, FaTrash, FaEye, FaShoppingCart, FaStar, FaClock, FaShieldAlt, FaSync, FaMobileAlt, FaLock, FaTwitter, FaLinkedin, FaFacebook, FaInstagram, FaPen, FaClipboard, FaBookOpen, FaFileAlt, FaGraduationCap, FaBrain, FaPuzzlePiece, FaUtensils, FaPlane, FaMusic, FaPray, FaBriefcase, FaMagic, FaGhost, FaHeartbeat, FaPalette, FaCheck, FaExclamationTriangle, FaList } from "react-icons/fa";

function Home() {
  // State management
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [userRole, setUserRole] = useState("user");
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("home");



  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  


  // Fetch books dengan error handling yang lebih baik
  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.get("/books");
      let booksArray = [];

      if (response.data) {
        // Handle different response formats
        if (Array.isArray(response.data)) {
          booksArray = response.data;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          booksArray = response.data.data;
        } else if (response.data.books && Array.isArray(response.data.books)) {
          booksArray = response.data.books;
        } else {
          console.error("Unexpected response format:", response.data);
          setBooks([]);
          setCategories([]);
          return;
        }

        const formattedBooks = booksArray.map(book => ({
          id: book.id || book._id || Math.random().toString(36).substr(2, 9),
          title: book.title || "Judul Tidak Tersedia",
          author: book.author || "Penulis Tidak Diketahui",
          publisher: book.publisher || "Penerbit Tidak Diketahui",
          year: book.year || book.published_year || "Tidak Diketahui",
          serial_number: book.serial_number || "SN000",
          description: book.description || "Tidak ada deskripsi",
          stock: book.stock || 0,
          price: book.price || 0,
          cover_url: book.cover_url || null,
          category: book.category || book.genre || "Umum",
          genre: book.genre || book.category || "Umum",
          created_at: book.created_at || new Date().toISOString()
        }));
        setBooks(formattedBooks);

        const bookCategories = [...new Set(formattedBooks.map(book => book.category).filter(Boolean))];
        const uniqueCategories = bookCategories.map(cat => ({
          name: cat,
          slug: cat.toLowerCase().replace(/\s+/g, '-')
        }));
        setCategories(uniqueCategories);
      } else {
        console.error("No data in response:", response);
        setBooks([]);
        setCategories([]);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);



  const footerContent = {
    description: "Perpustakaan digital terdepan yang menyediakan akses mudah dan terjangkau terhadap pengetahuan bagi semua kalangan.",
    contact: {
      email: "support@takupazlibrary.com",
      phone: "+62 21 1234 5678",
      address: "Jl. Pengetahuan No. 123, Jakarta"
    },
    social_links: [
      { name: "Facebook", icon: <FaFacebook />, url: "#" },
      { name: "Instagram", icon: <FaInstagram />, url: "#" },
      { name: "Twitter", icon: <FaTwitter />, url: "#" },
      { name: "LinkedIn", icon: <FaLinkedin />, url: "#" }
    ]
  };

  // Filter books dengan logika yang lebih jelas
  const filterBooks = useCallback(() => {
    let filtered = [...books];

    // Filter berdasarkan kategori jika bukan di view home
    if (viewMode === "home" && selectedCategory !== "all") {
      filtered = filtered.filter(book => {
        const bookCategory = book.category || book.genre || "";
        return bookCategory.toLowerCase() === selectedCategory.toLowerCase();
      });
    }

    // Filter berdasarkan search term
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(book => {
        const searchLower = searchTerm.toLowerCase();
        return (
          book.title?.toLowerCase().includes(searchLower) ||
          book.author?.toLowerCase().includes(searchLower) ||
          book.publisher?.toLowerCase().includes(searchLower) ||
          book.serial_number?.toLowerCase().includes(searchLower) ||
          book.category?.toLowerCase().includes(searchLower) ||
          book.genre?.toLowerCase().includes(searchLower)
        );
      });
    }

    setFilteredBooks(filtered);
  }, [books, searchTerm, selectedCategory, viewMode]);

  // Check user role
  const checkUserRole = useCallback(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setUserRole(user.role || "user");
      setUserEmail(user.email || "user@example.com");
      setUserName(user.name || user.email?.split('@')[0] || "User");
    } catch (error) {
      console.error("Error parsing user data:", error);
      setUserRole("user");
      setUserEmail("user@example.com");
      setUserName("User");
    }
  }, []);

  // Handle scroll untuk navbar
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scroll ke bawah - sembunyikan navbar
      setIsNavbarVisible(false);
    } else {
      // Scroll ke atas - tampilkan navbar
      setIsNavbarVisible(true);
    }
    
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      await fetchBooks();
      checkUserRole();
    };
    initializeData();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [fetchBooks, checkUserRole, handleScroll]);

  // Filter books ketika dependencies berubah
  useEffect(() => {
    filterBooks();
  }, [filterBooks]);



  // Book handlers
  const handleBookClick = (book) => {
    if (book && book.id) {
      setSelectedBook(book);
      // Prevent background scroll when modal is open
      document.body.style.overflow = 'hidden';
    }
  };

  const handleCloseDetail = () => {
    setSelectedBook(null);
    // Restore scroll
    document.body.style.overflow = 'auto';
  };

  const handleDeleteBook = async (bookId) => {
    if (!bookId) return;
    if (!window.confirm("Apakah Anda yakin ingin menghapus buku ini?")) return;

    try {
      await API.delete(`/books/${bookId}`);
      const updatedBooks = books.filter(book => book.id !== bookId);
      setBooks(updatedBooks);
      setSelectedBook(null);
      alert("Buku berhasil dihapus!");
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("Gagal menghapus buku!");
    }
  };

  const handleBuyBook = (book) => {
    if (!book) return;
    if (book.stock === 0) {
      alert(`Maaf, "${book.title}" sedang habis stok.`);
      return;
    }

    const confirmation = window.confirm(
      `Beli "${book.title}"?\n\nHarga: ${formatPrice(book.price)}\nPenulis: ${book.author}\nStok: ${book.stock} unit tersedia`
    );

    if (confirmation) {
      alert(`🎉 Terima kasih!\n\nPembelian "${book.title}" berhasil!\nSilakan lanjutkan ke proses pembayaran.`);
    }
  };



  // Navigation handlers
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();
    window.location.href = "/login";
  };

  const handleNavClick = (section) => {
    // Reset ke home view ketika navigasi ditekan
    if (viewMode !== "home") {
      setViewMode("home");
    }

    // Smooth scroll to section dengan offset untuk header fixed
    setTimeout(() => {
      const element = document.getElementById(`${section}-section`);
      if (element) {
        const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchTerm("");
  };

  const handleBackToHome = () => {
    setViewMode("home");
  };

  // Utility functions
  const formatPrice = (price) => {
    if (!price || price === 0) return "Gratis";
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };






  const getCategoryIcon = (category) => {
    const icons = {
      'Fiksi': <FaBookOpen />,
      'Non-Fiksi': <FaBook />,
      'Sains': <FaBrain />,
      'Teknologi': <FaMobileAlt />,
      'Sejarah': <FaClock />,
      'Biografi': <FaUser />,
      'Romance': <FaHeart />,
      'Misteri': <FaSearch />,
      'Fantasi': <FaMagic />,
      'Horror': <FaGhost />,
      'Bisnis': <FaBriefcase />,
      'Kesehatan': <FaHeartbeat />,
      'Seni': <FaPalette />,
      'Musik': <FaMusic />,
      'Travel': <FaPlane />,
      'Masakan': <FaUtensils />,
      'Agama': <FaPray />,
      'Filsafat': <FaBrain />,
      'Psikologi': <FaPuzzlePiece />,
      'Pendidikan': <FaGraduationCap />,
      'Umum': <FaFileAlt />
    };

    return icons[category] || <FaFileAlt />;
  };

  // Component untuk halaman kategori
  const CategoryPage = ({ category, books, onBack, onBookClick, onBuyClick }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const booksPerPage = 8;

    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);
    const totalPages = Math.ceil(books.length / booksPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
      <section className="category-page-section">
        <div className="category-page-header">
          <button className="back-button" onClick={onBack}>
            ← Kembali ke Beranda
          </button>
          <h1 className="category-page-title">
            {getCategoryIcon(category)} Kategori {category}
          </h1>
          <p className="category-page-subtitle">
            Menampilkan {books.length} buku dalam kategori {category}
          </p>
        </div>

        {currentBooks.length > 0 ? (
          <>
            <div className="books-grid">
              {currentBooks.map(book => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  onBookClick={onBookClick}
                  onBuyClick={onBuyClick}
                />
              ))}
            </div>
            
            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  className="pagination-btn"
                  disabled={currentPage === 1}
                  onClick={() => paginate(currentPage - 1)}
                >
                  ← Sebelumnya
                </button>
                
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
                    onClick={() => paginate(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button 
                  className="pagination-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => paginate(currentPage + 1)}
                >
                  Selanjutnya →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="no-books-found">
            <div className="no-books-icon">📚</div>
            <h3>Tidak ada buku dalam kategori ini</h3>
            <p>Maaf, tidak ada buku yang tersedia dalam kategori {category}.</p>
          </div>
        )}
      </section>
    );
  };

  // Component untuk semua buku
  const AllBooksPage = ({ books, onBack, onBookClick, onBuyClick }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const booksPerPage = 12;

    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);
    const totalPages = Math.ceil(books.length / booksPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
      <section className="all-books-page-section">
        <div className="all-books-page-header">
          <button className="back-button" onClick={onBack}>
            ← Kembali ke Beranda
          </button>
          <h1 className="all-books-page-title"><FaBook /> Semua Buku</h1>
          <p className="all-books-page-subtitle">
            Menampilkan {books.length} buku dari seluruh koleksi
          </p>
        </div>

        {currentBooks.length > 0 ? (
          <>
            <div className="books-grid">
              {currentBooks.map(book => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  onBookClick={onBookClick}
                  onBuyClick={onBuyClick}
                />
              ))}
            </div>
            
            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  className="pagination-btn"
                  disabled={currentPage === 1}
                  onClick={() => paginate(currentPage - 1)}
                >
                  ← Sebelumnya
                </button>
                
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
                    onClick={() => paginate(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button 
                  className="pagination-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => paginate(currentPage + 1)}
                >
                  Selanjutnya →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="no-books-found">
            <div className="no-books-icon">📚</div>
            <h3>Tidak ada buku dalam koleksi</h3>
            <p>Belum ada buku yang tersedia saat ini.</p>
          </div>
        )}
      </section>
    );
  };

  // Footer component - Professional Compact Horizontal Design
  const FooterSection = () => (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Single Row Horizontal Layout */}
        <div className="footer-horizontal-row">
          {/* Brand */}
          <div className="footer-brand-compact">

            <div>
              <h3 className="FF">Takupaz Library</h3>
              <p>"Toko buku online terbesar, terlengkap dan terpercaya di Indonesia"</p>
                        <div className="footer-column-compact">
                          <br></br>
            <h4>Ikuti Kami</h4>
            <div className="social-links-compact">
              {footerContent.social_links.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                  {social.icon}
                </a>
              ))}
              <a href="#"><FaPen /></a>
            </div>
          </div>
            </div>
          </div>



          {/* Berbelanja */}
          <div className="footer-column-compact">
            <h4>Berbelanja</h4>
            <ul>
              <li><a href="#books-section" onClick={(e) => { e.preventDefault(); handleNavClick("books"); }}>Berbelanja</a></li>
              <li><a href="/payment">Pembayaran</a></li>
              <li><a href="/shipping">Pengiriman</a></li>
            </ul>
          </div>

          {/* Tentang Kami */}
          <div className="footer-column-compact">
            <h4>Tentang Kami</h4>
            <ul>
              <li><a href="#about-section" onClick={(e) => { e.preventDefault(); handleNavClick("about"); }}>Tentang Kami</a></li>
              <li><a href="/stores">Toko Kami</a></li>
            </ul>
          </div>

          {/* Lainnya */}
          <div className="footer-column-compact">
            <h4>Lainnya</h4>
            <ul>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/terms">Syarat & Ketentuan</a></li>
              <li><a href="/privacy">Kebijakan Privasi</a></li>
              <li><a href="#contact-section" onClick={(e) => { e.preventDefault(); handleNavClick("contact"); }}>Hubungi Kami</a></li>
              <li><a href="/partnership">Kerja Sama</a></li>
            </ul>
          </div>



          {/* Social Media */}

        </div>

        {/* Copyright */}
        <div className="footer-bottom-compact">
          <p>&copy; 2025 PT Takupaz Library • <a href="/privacy">Kebijakan Privasi</a> • <a href="/terms">Syarat & Ketentuan</a></p>
        </div>

        {/* Chat Widget */}
        <div className="chat-widget" onClick={() => window.open('https://mail.google.com/mail/u/0/#inbox?compose=CllgCJZfSNnGLGpsxPlZcnhQwgmfkTVCzrvDrjxVBDnRwfTJDSjHgWlTXPdVTmJzGMzkGxgPFWg', '_blank')}>
          <span>💬 Tanya Admin di sini</span>
        </div>
      </div>
    </footer>
  );

  if (loading) {
    return <Loader />
  }

  return (
    <div className="home-container">
      {/* Fixed Header */}
      <header className={`header ${isNavbarVisible ? 'visible' : 'hidden'}`}>
        <div className="header-content">
          <div className="user-profile">
            <div className="user-avatar">
              <span className="avatar-icon"><FaUser /></span>
            </div>
            <div className="user-details">
              <div className="user-name">{userName} </div>
              <div className="user-email">{userEmail}</div>
            </div>
          </div>
<div style={{position: 'relative', height: '50px', left: '35%'}}>
  <TextPressure
    text="Takupaz Library"
    flex={true}
    alpha={false}
    stroke={false}
    width={true}
    weight={true}
    italic={true}
    textColor="black"
    strokeColor="#ff0000"
    minFontSize={36}
  />
</div>
          <div className="header-right">
            <div className="user-role"></div>
            <nav className="nav-menu">
              {userRole === "admin" && (
                <a href="/admin" className="nav-link">Mengelola</a>
              )}
            </nav>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area - Scrollable */}
      <div className="main-content">
        {viewMode === "all-books" ? (
          <AllBooksPage
            books={filteredBooks}
            onBack={handleBackToHome}
            onBookClick={handleBookClick}
            onBuyClick={handleBuyBook}
          />
        ) : (
          <>


          <section className="Search">
          <div className="filter-container">
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>

  <input className="search-rex"
    type="text"
    placeholder= "🔎︎ Cari buku kesukaanmu...."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      flex: 1,
      minWidth: '600px',
      padding: '0.75rem 1rem',
      border: '2px solid #e2e8f0',
      borderRadius: '8px'

    }}

  />
  <select className="dropdown"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}

  >
    <option value="all">Semua Kategori</option>
    {categories.map((category, index) => (
      <option key={index} value={category.name}>
        {category.name}
      </option>
    ))}
  </select>
</div>
</div>
          </section>
        
            {/* Main Books Section */}
            <section id="books-section" className="featured-books-section">

  <div className="filter-container">


   
  </div>
              <div className="section-header">
                <h2 className="section-title">
                  {selectedCategory !== "all" ? <><FaBook /> {selectedCategory}</> : <><FaBook /> Semua Buku</>}
                  {searchTerm && " - Hasil Pencarian"}
                </h2>
                <div className="section-header-actions">
                  <p className="section-subtitle">
                    {searchTerm 
                      ? `Menemukan ${filteredBooks.length} hasil untuk "${searchTerm}"${selectedCategory !== "all" ? ` dalam kategori ${selectedCategory}` : ''}`
                      : selectedCategory !== "all" 
                        ? `Menampilkan ${filteredBooks.length} buku dalam kategori ${selectedCategory}`
                        : `Koleksi lengkap kami - ${filteredBooks.length} buku`
                    }
                  </p>

                </div>
              </div>

              {filteredBooks.length > 0 ? (
                <div className="books-grid">
                  {filteredBooks.map(book => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onBookClick={handleBookClick}
                      onBuyClick={handleBuyBook}
                    />
                  ))}
                </div>
              ) : (
                <div className="no-books-found">
                  <div className="no-books-icon">📚</div>
                  <h3>Tidak ada buku yang ditemukan</h3>
                  <p>
                    {searchTerm 
                      ? `Maaf, tidak ada hasil untuk "${searchTerm}". Coba kata kunci lain.`
                      : selectedCategory !== "all"
                        ? `Tidak ada buku dalam kategori ${selectedCategory}.`
                        : "Belum ada buku dalam koleksi."
                    }
                  </p>
                  <button className="clear-search-btn" onClick={clearFilters}>
                    📋 Tampilkan Semua Buku
                  </button>
                </div>
              )}
            </section>

           

            <FooterSection />
          </>
        )}

        {/* Book Detail Modal */}
        {selectedBook && (
          <BookDetail 
            book={selectedBook} 
            onClose={handleCloseDetail}
            isAdmin={userRole === "admin"}
            onDelete={handleDeleteBook}
            onBuyClick={handleBuyBook}
          />
        )}
      </div>
    </div>
  );
}

export default Home;