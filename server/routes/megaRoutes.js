
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { Storage } = require('megajs');

const storage = multer.memoryStorage();
const upload = multer({ storage });

const storageClient = new Storage({
  email: process.env.MEGA_EMAIL,
  password: process.env.MEGA_PASSWORD,
});

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { author, title, publication_year } = req.body;

    if (!author || !title) {
      return res.status(400).json({ message: 'Author and title are required' });
    }

    await storageClient.ready;

    // Upload file to MEGA and get file node
    const fileNode = await new Promise((resolve, reject) => {
      storageClient.root.upload(req.file.originalname, req.file.buffer, (err, file) => {
        if (err) return reject(err);
        resolve(file);
      });
    });

    // Generate public link
    const publicLink = await new Promise((resolve, reject) => {
      fileNode.link((err, link) => {
        if (err) return reject(err);
        resolve(link);
      });
    });

    // Insert metadata into PostgreSQL
    const insertQuery = `
      INSERT INTO books (title, author, publication_year, public_link)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;

    const values = [title, author, publication_year || null, publicLink];

    const db = require('../config/db');
    const result = await db.query(insertQuery, values);

    res.status(200).json({
      message: 'File uploaded and metadata saved successfully',
      book: result.rows[0],
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

module.exports = router;




// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const { Storage } = require('megajs');

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// const storageClient = new Storage({
//   email: process.env.MEGA_EMAIL,
//   password: process.env.MEGA_PASSWORD,
// });

// router.post('/upload', upload.single('file'), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: 'No file uploaded' });
//     }

//     await storageClient.ready;

//     const root = storageClient.root;
//     const uploadStream = root.upload({
//       name: req.file.originalname,
//       size: req.file.size,
//     });

//     uploadStream.write(req.file.buffer);
//     uploadStream.end();

//     uploadStream.on('complete', async () => {
//       try {
//         // const file = uploadStream.file;
//         const publicLink = await uploadStream.exportLink();
//         console.log('Public Link:', publicLink);
//         res.status(200).json({ link: publicLink });
//       } catch (error) {
//         console.error('Error generating public link:', error);
//         res.status(500).json({ message: 'Error generating public link', error: error.message });
//       }
//     });

//     uploadStream.on('error', (error) => {
//       res.status(500).json({ message: 'Upload error', error: error.message });
//     });

//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// });

// module.exports = router;













// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const { Storage } = require('megajs');

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// const storageClient = new Storage({
//   email: process.env.MEGA_EMAIL,
//   password: process.env.MEGA_PASSWORD,
// });

// // Helper to delay execution
// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// router.post('/upload', upload.single('file'), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: 'No file uploaded' });
//     }

//     // Ensure storage is ready
//     await storageClient.ready;

//     // Upload file
//     await storageClient.upload(req.file.originalname, req.file.buffer);

//     // ⏱️ Wait 2 seconds to ensure MEGA syncs internal tree
//     await delay(2000);

//     // Refresh MEGA storage tree
//     await storageClient.reload();

//     // Now try to find the file node
//     const fileNode = storageClient.root.children.find(
//       (child) => child.name === req.file.originalname
//     );

//     if (!fileNode) {
//       return res.status(500).json({
//         message: 'File uploaded but not found in MEGA tree after refresh',
//       });
//     }

//     // Export public link
//     fileNode.link((err, link) => {
//       if (err) {
//         console.error('Link generation error:', err);
//         return res.status(500).json({
//           message: 'Error generating public link',
//           error: err.message,
//         });
//       }

//       console.log('Public link:', link);
//       return res.status(200).json({ link });
//     });
//   } catch (error) {
//     console.error('Upload error:', error);
//     res.status(500).json({
//       message: 'Upload failed',
//       error: error.message,
//     });
//   }
// });

// module.exports = router;





