import React, { useState, useEffect } from 'react';
import API from '../api/api';
import '../../CSS/AdminPanel.css';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Search, Plus, Edit, Trash2, X, Image } from 'lucide-react';


const AdminPanel = () => {
  const navigate = useNavigate(); // ✅ Tambahkan ini
  const [activeTab, setActiveTab] = useState('books');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const genres = [...new Set(books.map(book => book.genre).filter(Boolean))];

  
 


  // Form states
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    publisher: '',
    year: new Date().getFullYear(),
    serial_number: '',
    description: '',
    stock: 1,
    price: 0,
    genre: '',
    cover_uri: ''
  });

  // Fetch data
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await API.get('/books');
      setBooks(response.data || []);
    } catch (error) {
      console.error('Error fetching books:', error);
      alert('Error fetching books');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await API.get('/users');
      setUsers(response.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Error fetching users');
    }
  };

  useEffect(() => {
    if (activeTab === 'books') {
      fetchBooks();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab]);

  // Book CRUD Operations
  const handleAddBook = () => {
    setEditingBook(null);
    setBookForm({
      title: '',
      author: '',
      publisher: '',
      year: new Date().getFullYear(),
      serial_number: '',
      description: '',
      stock: 1,
      price: 0,
      genre: '',
      cover_uri: ''
    });
    setShowBookForm(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      year: book.year,
      serial_number: book.serial_number,
      description: book.description,
      stock: book.stock,
      price: book.price,
      genre: book.genre,
      cover_url: book.cover_url || ''
    });
    setShowBookForm(true);
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await API.delete(`/books/${bookId}`);
      alert('Book deleted successfully');
      fetchBooks();
    } catch (error) {
      console.error('Error deleting book:', error);
      alert('Error deleting book');
    }
  };

  const handleBookFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await API.put(`/books/${editingBook.id}`, bookForm);
        alert('Book updated successfully');
      } else {
        await API.post('/books', bookForm);
        alert('Book added successfully');
      }
      setShowBookForm(false);
      fetchBooks();
    } catch (error) {
      console.error('Error saving book:', error);
      alert('Error saving book');
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // User Management Operations
  const handleRoleChange = async (userId, newRole) => {
    try {
      await API.put(`/users/${userId}`, { role: newRole });
      alert('User role updated successfully');
      fetchUsers();
    } catch (error) {
      console.error('Error updating user role:', error);
      alert('Error updating user role');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await API.delete(`/users/${userId}`);
      alert('User deleted successfully');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Error deleting user');
    }
  };

  // Filter books based on search and genre
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.serial_number?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === '' || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Dashboard<button className='Back'  onClick={() => navigate('/home')} >Back</button></h1> 
        <p>Manage books and users</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'books' ? 'active' : ''}`}
          onClick={() => setActiveTab('books')}
        >
          <BookOpen size={16} />
          Book Management
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <Users size={16} />
          User Management
        </button>
      </div>

      {activeTab === 'books' && (
        <div className="books-section">
          <div className="section-header">
            <div className="search-box">

              <button className="btn-primary" onClick={handleAddBook}>
                <Plus size={16} />
                Add New Book
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading books...</div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Cover</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Genre</th>
                    <th>Publisher</th>
                    <th>Year</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBooks.map(book => (
                    <tr key={book.id}>
                      <td>
                        {book.cover_url ? (
                          <img src={book.cover_url} alt={book.title} className="book-cover" />
                        ) : (
                          <div className="book-cover-placeholder">
                            <Image size={16} />
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="book-title">{book.title}</div>
                        <div className="book-serial">SN: {book.serial_number}</div>
                      </td>
                      <td>{book.author}</td>
                      <td>
                        <span className="genre-tag">{book.genre}</span>
                      </td>
                      <td>{book.publisher}</td>
                      <td>{book.year}</td>
                      <td>
                        <span className={`stock-badge ${book.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                          {book.stock}
                        </span>
                      </td>
                      <td>{formatPrice(book.price)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditBook(book)}
                          >
                            <Edit size={14} />
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteBook(book.id)}
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                          
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredBooks.length === 0 && (
                <div className="no-data">
                  <i className="icon-book"></i>
                  <p>No books found</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="users-section">
          <div className="section-header">
            <h3>User Management</h3>
            <p>Manage user roles and accounts</p>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="user-details">
                          <div className="user-name">{user.name || 'No Name'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <select 
                        value={user.role} 
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        className="role-select"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>{formatDate(user.created_at)}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteUser(user.id)}
                        disabled={user.role === 'admin'}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Book Form Modal */}
      {showBookForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingBook ? 'Edit Book' : 'Add New Book'}</h3>
              <button
                className="close-button"
                onClick={() => setShowBookForm(false)}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleBookFormSubmit} className="book-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={bookForm.title}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Author *</label>
                  <input
                    type="text"
                    name="author"
                    value={bookForm.author}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Publisher *</label>
                  <input
                    type="text"
                    name="publisher"
                    value={bookForm.publisher}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Genre *</label>
                  <input
                    type="text"
                    name="genre"
                    value={bookForm.genre}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Year *</label>
                  <input
                    type="number"
                    name="year"
                    value={bookForm.year}
                    onChange={handleFormChange}
                    min="1900"
                    max={new Date().getFullYear()}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Serial Number *</label>
                  <input
                    type="text"
                    name="serial_number"
                    value={bookForm.serial_number}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    value={bookForm.stock}
                    onChange={handleFormChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price (IDR) *</label>
                  <input
                    type="number"
                    name="price"
                    value={bookForm.price}
                    onChange={handleFormChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Cover Image URL</label>
                  <input
                    type="url"
                    name="cover_url"
                    value={bookForm.cover_url}
                    onChange={handleFormChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={bookForm.description}
                    onChange={handleFormChange}
                    rows="4"
                    required
                  ></textarea>
                </div>
              </div>
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setShowBookForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
                
              </div>
            </form>
            
          </div>
         
        </div>
      )}
    </div>
  );

};

export default AdminPanel;