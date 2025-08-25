// PopularBooks.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
// import "../styles/PopularBooks.css";
import "./styles/PopularBooks.css"
import booksData from "../booksData.json";
import aliceImage from "./styles/alice.jpg";

const PopularBooks = () => {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  useEffect(() => {
    setBooks(booksData);
  }, []);

  const filteredBooks =
    filter === "all" ? books : books.filter((book) => book.genre === filter);

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="popular-books-page">
      {/* Navbar integrated into the page */}
      <header className="navbar">
        <h1 className="logo">GOLibPro</h1>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li> {/* Update Home link */}
          <li><Link to="/books">Books</Link></li> {/* Update Books link */}
          <li>Genres</li>
          <li><Link to="/topRatedBooks">Top Rated</Link></li>
        </ul>
      </header>

      {/* Page Header */}
      <section className="page-header">
        <h2>Popular Books</h2>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <label htmlFor="genre-filter">Filter by Genre: </label>
        <select
          id="genre-filter"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Science">Science</option>
          <option value="History">History</option>
        </select>
      </section>

      {/* Books Grid */}
      <section className="books-grid">
        {currentBooks.map((book) => (
          <div key={book.id} className="book-card">
            {/* Using the 'alice' image from your styles folder */}
            <img
              src={aliceImage}
              alt={book.title}
              className="book-image"
            />
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">by {book.author}</p>
          </div>
        ))}
      </section>

      {/* Pagination */}
      <section className="pagination">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className={`page-button ${currentPage === index + 1 ? "active" : ""}`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <ul className="footer-links">
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
          <li>About</li>
        </ul>
        <p>© 2025 GOLibPro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default PopularBooks;