import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home.js";
import Books from "./Books.js";
import PopularBooks from "./components/PopularBooks.js";
import TopRatedBooks from "./components/TopRatedBooks.js"; // Import the component
import TopReads from "./components/TopReads.js"; // Import the Top Reads component
import Dashboard from "./components/Dashboard.js";
import UploadBooks from "./components/UploadBooks.js"; // Import the UploadBooks component
import BookViewer from './components/BookViewer.js';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/popular-books" element={<PopularBooks />} />
        <Route path="/topRatedBooks" element={<TopRatedBooks />} /> {/* Add the route */}
        <Route path="/top-Reads" element={<TopReads />} /> {/* Add the route for Top Reads */}
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/upload-Books" element={<UploadBooks />} />
          <Route path="/book/view/:id" element={<BookViewer />} />
      </Routes>
    </Router>
  );
};

export default App;
