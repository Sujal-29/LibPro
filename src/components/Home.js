import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles/Home.css";
import searchIcon from "./search.svg";
import LoginModal from "./LoginModal.js";
import booksData from "../booksData.json"; // Importing the book data

const Home = () => {
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [books, setBooks] = useState(booksData); // Set initial books data
    const [filteredBooks, setFilteredBooks] = useState([]);

    const [openedBook, setOpenedBook] = useState(null);

    const openBook = (bookTitle) => {
        const bookFiles = {
          'Think and Grow Rich': 'Think and Grow Rich by Napoleon Hill .pdf',
          'AI Notes': 'AI NOTES.pdf',
          'sujal python': 'sujal python.pdf', 
        };
        setOpenedBook(bookFiles[bookTitle] || `${bookTitle}.pdf`);
    };

    const closeBook = () => {
        setOpenedBook(null);
    };

    useEffect(() => {
        // Filter books based on search term 
        const results = books.filter(book =>
            book.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredBooks(results);
    }, [searchTerm, books]); // Re-run effect when searchTerm or books change

    return (
        <div className="home-container">
            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">GOLibPro</div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/books">Books</Link></li>
                    <li><Link to="/popular-books">Genres</Link></li>
                    <li><Link to="/top-Reads">Top Reads</Link></li>
    
                </ul>

                <button className="login-btn" onClick={() => setIsLoginModalOpen(true)}>Login</button>
            </nav>

            {/* Hero Section */}
            <div className="hero-section">
                <div className="overlay"></div>
                <div className="hero-content">
                    <h1>GOLibPro </h1>
                    <p>
                        Your ultimate online library where knowledge is free and accessible
                        to all. Explore thousands of books and bookmark your favorites!
                    </p>

                    {/* Search Box */}
                    <div className="search-box">
                        <input onChange={(e) => setSearchTerm(e.target.value)} type="text" placeholder="Search books..." />
                        {/* <button><img src="LibPro/src/components/search.svg" alt="" /></button> */}
                        <button><img src={searchIcon} alt="" width="20px" height="20px"/></button>
                    </div>

                    <button className="explore-btn">Explore Library</button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="main-content">
              {openedBook ? (
                <div className="pdf-viewer-container">
                  <embed 
                    src={`/books/${openedBook}`}
                    type="application/pdf"
                    width="100%"
                    height="100%"
                  />
                  <button onClick={closeBook} className="close-pdf-btn">
                    ← Back to Library
                  </button>
                </div>
              ) : (
                <div className="text-section">
                {searchTerm === "" ? (
                    <>
                        <h2>It's Absolutely Free and SAFE to Read Books on GOLibPro</h2>
                        <p>
                            GOLibPro is a digital library offering a seamless reading experience
                            with no ads. Access a vast collection of books, articles, and
                            research materials without any restrictions.
                        </p>
                        <p>
                            We ensure high-quality book scans with an interactive interface.
                            Enjoy your favorite books without interruptions and expand your
                            knowledge today.
                        </p>
                        <p>
                            Start your journey now and explore over 300,000 books available for
                            free reading!
                        </p>
                    </>
                ) : (
                    <div className="filtered-books">
                        {filteredBooks.map(book => (
                            <div key={book.id}>
                                <h3>{book.title}</h3>
                                <p>{book.author}</p>
                                <p>{book.year}</p>
                                <img src={book.image} alt={book.title} />
                                <button onClick={()=> openBook(book.title)}>Open</button>
                            </div>
                        ))}
                    </div>

                )}
            </div>
            )};

            {/*Footer*/}
            <footer className="footer">
                <div className="footer-links">
                    <a href="#">Android App</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Contact</a>
                    <a href="#">Sitemap</a>
                </div>
                <p>
                    GOLibPro is a free online reading platform with a vast collection of
                    books and research materials. Download and read your favorite books
                    anytime.
                </p>
                <p>© 2025 GOLibPro</p>
            </footer>

            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
        </div>
    

        </div>
 );
};

export default Home;
