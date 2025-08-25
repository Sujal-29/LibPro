const express = require('express');
const cors = require('cors');
require('dotenv').config();


const megaRoutes = require('./routes/megaRoutes');
const booksRoutes = require('./routes/booksRoutes');
const pdfProxyRoutes = require('./routes/pdfProxyRoutes');
const bookRoutes = require('./routes/routers');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Connect Database
// connectDB();

// Middleware
app.use(cors());
app.use(express.json());



// Routes     
app.use('/api/mega', megaRoutes);
app.use('/api/books', booksRoutes);
app.use('/api', pdfProxyRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
