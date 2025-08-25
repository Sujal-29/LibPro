 import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import booksData from '../booksData.json';
import './styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Get logged in user info from localStorage
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      // Redirect to login if not logged in
      navigate('/');
      return;
    }
    setUser(loggedInUser);

    // Get user's favorite books from localStorage or empty array
    const userFavorites = JSON.parse(localStorage.getItem(`favorites_${loggedInUser.id}`)) || [];
    setFavorites(userFavorites);
  }, [navigate]);

  const removeFavorite = (bookId) => {
    const updatedFavorites = favorites.filter(book => book.id !== bookId);
    setFavorites(updatedFavorites);
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(updatedFavorites));
  };

  const openBook = (book) => {
    const filenameMap = {
      'Think and Grow Rich': 'Think and Grow Rich by Napoleon Hill .pdf',
      'AI Notes': 'AI NOTES.pdf',
      'Sujal Gautam resume (5)': 'Sujal Gautam resume (5).pdf'
    };
    const filename = filenameMap[book.title] || `${book.title}.pdf`;
    window.open(`/books/${filename}`, '_blank');
  };

  if (!user) {
    return null; // or loading spinner
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="logo">GOLibPro</h1>
          <ul className="nav-links">
            <li onClick={() => navigate('/')}>Home</li>
            <li onClick={() => navigate('/books')}>Books</li>
            <li onClick={() => navigate('/popular-books')}>Genres</li>
            <li onClick={() => navigate('/topReads')}>Top Reads</li>
          </ul>
        </div>
      </nav>

      <h2>Welcome, {user.name}!</h2>
      <div className="user-info">
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <h3>Your Favorite Books</h3>
      {favorites.length === 0 ? (
        <p>You have no favorite books yet.</p>
      ) : (
        <div className="books-grid">
          {favorites.map(book => (
            <div className="book-card" key={book.id}>
              <img src={book.image} alt={book.title} className="book-image" />
              <h4 className="book-title">{book.title}</h4>
              <p className="book-author">by {book.author}</p>
              <button onClick={() => openBook(book)}>Open</button>
              <button onClick={() => removeFavorite(book.id)} className="remove-btn">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
