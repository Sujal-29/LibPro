// TopRatedBooks.js
import React from "react";
// import "../styles/TopRatedBooks.css";
import "./styles/TopRatedBooks.css"
import { Link } from "react-router-dom";
import topRatedData from "../topRatedData.json";
import aliceImage from "./styles/alice.jpg";

const TopRatedBooks = () => {
    return (
        <div className="toprated-page">
            {/* Navbar */}
            <nav className="navbar">
                <div className="navbar-container">
                    <h1 className="logo">GOLibPro</h1>
                    <ul className="nav-links">

                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/books">Books</Link></li>
                    <li><Link to="/popular-books">Genres</Link></li> 
                    <li><Link to="/topRatedBooks">Top Rated</Link></li>

                    </ul>
                </div>
            </nav>
           


            {/* Page Header */}
            <section className="page-header">
                <h2>Top Rated Books</h2>
            </section>

            {/* Books Grid */}
            <section className="books-grid">
                {topRatedData.map((book) => (
                    <div key={book.id} className="book-card">
                        <img src={aliceImage} alt={book.title} className="book-image" />
                        <h3 className="book-title">{book.title}</h3>
                        <p className="book-author">by {book.author}</p>
                        <div className="book-rating">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <span
                                    key={index}
                                    className={`star ${index < Math.round(book.rating) ? "filled" : ""
                                        }`}
                                >
                                    &#9733;
                                </span>
                            ))}
                            <span className="rating-value">{book.rating.toFixed(1)}</span>
                        </div>
                    </div>
                ))}
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <ul className="footer-links">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>About</li>
                    </ul>
                    <p>&copy; 2025 GOLibPro. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default TopRatedBooks;
