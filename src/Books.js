import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./components/styles/Books.css";
import aliceImage from "./components/styles/alice.jpg";

const Books = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/books");
        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }
        const data = await response.json();
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const openBook = (book) => {
    try {
      navigate(`/book/view/${book.id}`);
    } catch (error) {
      console.error("Error opening book:", error);
      alert(`Could not open the book: ${book.title}`);
    }
  };

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="books-page">
      <nav className="navbar">
        <div className="logo">GOLibPro</div>
        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => navigate("/books")}>Books</li>
          <li onClick={() => navigate("/popular-books")}>Genres</li>
          <li onClick={() => navigate("/Top-Reads")}>Top Reads</li>
        </ul>
      </nav>

      <div className="books-container">
        <h2 className="books-header">Books Collection</h2>
        <div className="books-grid">
          {books.length === 0 ? (
            <p>No books found.</p>
          ) : (
            books.map((book) => (
              <div key={book.id} className="book-card">
                <img src={aliceImage} alt={book.title} className="book-image" />
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <button onClick={() => openBook(book)}>Open</button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pagination">
        <button className="page-button">1</button>
        <button className="page-button">2</button>
        <button className="page-button">3</button>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 GOLibPro. All rights reserved.</p>
          <ul className="footer-links">
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Help</li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default Books;
