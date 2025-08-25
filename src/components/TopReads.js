import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import booksData from '../booksData.json'; // Adjust the path as necessary
import './styles/TopReads.css'; // Import the CSS file
// import aliceImage from '../styles/alice.jpg'; // Adjust the path as necessary
import aliceImage from './styles/alice.jpg'

const TopReads = () => {
    const [recentlyOpened, setRecentlyOpened] = useState([]);

    useEffect(() => {
        const storedBooks = localStorage.getItem('recentlyOpenedBooks');
        if (storedBooks) {
            setRecentlyOpened(JSON.parse(storedBooks));
        }
    }, []);

    const openBook = (book) => {
        window.open(`./books/${book.title}.pdf`, '_blank');

        if (!recentlyOpened.some(b => b.id === book.id)) {
            setRecentlyOpened(prev => [...prev, book]);
        }
    };

    console.log(recentlyOpened); // Debugging line to check the state

    return (
        <div className="top-reads-container">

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

            <h2>Top Reads</h2>
            {recentlyOpened.length === 0 ? (
                <p>No recently opened books.</p>
            ) : (
                recentlyOpened.map((book) => (
                    <div className="top-reads-item" key={book.id}>
                    <img src={aliceImage} alt={book.title} className="book-image" />
                        <h3>{book.title}</h3>
                        <p>{book.author}</p>
                        <button onClick={() => openBook(book)}>Open Book</button>
                    </div>
                ))
            )}
        </div>
    );
};

export default TopReads;
