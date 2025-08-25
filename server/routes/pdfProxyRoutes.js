// const express = require('express');
// const router = express.Router();
// const axios = require('axios');

// // Proxy route to fetch PDF from MEGA link and stream to frontend
// router.get('/proxy-pdf/:id', async (req, res) => {
//   const bookId = req.params.id;

//   try {
//     // TODO: Fetch the MEGA public_link for the bookId from your database
//     // For demonstration, assume you have a function getBookById that returns book metadata
//     const book = await getBookById(bookId);
//     if (!book) {
//       return res.status(404).json({ message: 'Book not found' });
//     }

//     const megaUrl = book.public_link;

//     // Stream the PDF from MEGA to the client
//     const response = await axios({
//       method: 'get',
//       url: megaUrl,
//       responseType: 'stream',
//     });

//     res.setHeader('Content-Type', 'application/pdf');
//     response.data.pipe(res);
//   } catch (error) {
//     console.error('Error proxying PDF:', error);
//     res.status(500).json({ message: 'Failed to proxy PDF', error: error.message });
//   }
// });

// // Dummy function to simulate fetching book metadata from DB
// async function getBookById(id) {
//   // Replace this with actual DB query
//   // Example:
//   // const result = await db.query('SELECT * FROM books WHERE id = $1', [id]);
//   // return result.rows[0];
//   return {
//     id,
//     public_link: 'https://example.com/sample.pdf' // Replace with actual MEGA link or test PDF link
//   };
// }

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const axios = require('axios');

// // GET /api/proxy-pdf/:id - Stream a PDF by ID (using dummy data)
// router.get('/proxy-pdf/:id', async (req, res) => {
//   const bookId = req.params.id;

//   try {
//     const book = await getBookById(bookId);
//     if (!book || !book.public_link) {
//       return res.status(404).json({ message: 'Book not found or missing PDF link' });
//     }

//     const pdfUrl = book.public_link;

//      if (pdfUrl.startsWith('http://localhost:3000')) {
//       return res.redirect(pdfUrl);
//     }

//     const response = await axios({
//       method: 'get',
//       url: pdfUrl,
//       responseType: 'stream',
//     });

//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', 'inline; filename="book.pdf"');
//     response.data.pipe(res);
    
//   } catch (error) {
//     console.error('Error proxying PDF:', error.message);
//     res.status(500).json({
//       message: 'Failed to proxy PDF',
//       error: error.message,
//     });
//   }
// });

// // ✅ Dummy version for testing — replace with real DB logic
// async function getBookById(id) {
//   return {
//     id,
//     // public_link: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
//     // public_link: 'https://mega.nz/file/tMoznSwD#Tjd7QiOkcoGjkeO6_0Nly5y4CIjoTG3GozlShwcGEGA',
//     // title: 'Sujal Gautam Resume 5',
//     // author: 'Sujal Gautam',
//     public_link: 'http://localhost:3000/books/pdf/resume.pdf',

//   };
// }

// module.exports = router;



const express = require('express');
const router = express.Router();
const mega = require('megajs'); // Ensure megajs is installed

// Mock function to get book metadata by ID
// const getBookById = (id) => {
//   // Replace with actual DB call
//   return {
//     id,
//     title: 'Sample Book',
//     // This should be the MEGA file ID or link, not the public page URL
//     megaFileId: ''
//   };
// };

const pool = require('../config/db'); // Corrected import path for database connection

// Function to get book metadata by ID from PostgreSQL
const getBookById = async (id) => {
  const query = 'SELECT id, title, public_link FROM books WHERE id = $1';
  const values = [id];
  try {
    const res = await pool.query(query, values);
    if (res.rows.length === 0) {
      return null;
    }
    return res.rows[0];
  } catch (err) {
    console.error('Error fetching book from DB:', err);
    throw err;
  }
};

router.get('/proxy-pdf/:id', async (req, res) => {
  try {
    const bookId = req.params.id;
    const book = await getBookById(bookId);

    if (!book) {
      return res.status(404).send('Book not found');
    }

    // Use MEGA SDK to get the file stream using the public_link stored in DB
    const file = mega.File.fromURL(book.public_link);

    file.loadAttributes(() => {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${book.title}.pdf"`);

      const downloadStream = file.download();

      downloadStream.on('error', (err) => {
        console.error('Error downloading file from MEGA:', err);
        res.status(500).send('Error downloading file');
      });

      downloadStream.pipe(res);
    });
  } catch (error) {
    console.error('Error in proxy-pdf route:', error);
    res.status(500).send('Internal server error');
  }
});

module.exports = router;
