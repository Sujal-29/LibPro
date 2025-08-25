import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
// import 'react-pdf/dist/esm/Page/TextLayer.css';
import '../components/styles/Books.css';

// Set workerSrc for react-pdf (updated for version 10.x)
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const BookViewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        // Fetch book metadata first
        const response = await fetch(`http://localhost:5000/api/books/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch book');
        }
        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchBook();
  }, [id]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const goToPrevPage = () => setPageNumber(prev => (prev > 1 ? prev - 1 : prev));
  const goToNextPage = () => setPageNumber(prev => (prev < numPages ? prev + 1 : prev));

  if (error) return <div>Error: {error}</div>;
  if (!book) return <div>Loading book...</div>;

  return (
    <div className="book-viewer-page">
      <nav className="navbar">
        <div className="logo" onClick={() => navigate('/')}>GOLibPro</div>
        <ul className="nav-links">
          <li onClick={() => navigate('/')}>Home</li>
          <li onClick={() => navigate('/books')}>Books</li>
          <li onClick={() => navigate('/popular-books')}>Genres</li>
          <li onClick={() => navigate('/Top-Reads')}>Top Reads</li>
        </ul>
      </nav>

      <div className="book-viewer-container">
        <h2>{book.title}</h2>
        <p>by {book.author}</p>
        <div className="pdf-controls">
          <button onClick={goToPrevPage} disabled={pageNumber <= 1}>Previous</button>
          <span>Page {pageNumber} of {numPages}</span>
          <button onClick={goToNextPage} disabled={pageNumber >= numPages}>Next</button>
        </div>
        <div className="pdf-document">
          <Document
            file={`http://localhost:5000/api/proxy-pdf/${book.id}`}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={error => setError(error.message)}
          >
            <Page pageNumber={pageNumber} />
          </Document>
        </div>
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

export default BookViewer;
