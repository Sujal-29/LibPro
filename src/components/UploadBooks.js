import React, { useState } from 'react';

const UploadBook = () => {
  const [file, setFile] = useState(null);
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [publicationYear, setPublicationYear] = useState('');
  const [uploadStatus, setUploadStatus] = useState('');
  const [downloadLink, setDownloadLink] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setUploadStatus('');
    setDownloadLink('');
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadStatus('Please select a file first.');
      return;
    }
    if (!author.trim() || !title.trim()) {
      setUploadStatus('Please enter both author and title.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('author', author);
    formData.append('title', title);
    formData.append('publication_year', publicationYear);

    try {
      setUploadStatus('Uploading...');
      const response = await fetch('http://localhost:5000/api/mega/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      setUploadStatus('Upload successful!');
      setDownloadLink(data.book.public_link || data.book.link || '');
      // Clear inputs after successful upload
      setFile(null);
      setAuthor('');
      setTitle('');
      setPublicationYear('');
    } catch (error) {
      setUploadStatus('Upload failed: ' + error.message);
    }
  };

  return (
    <div>
      <h2>Upload Book to MEGA</h2>
      <input type="file" onChange={handleFileChange} />
      <br />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Publication Year"
        value={publicationYear}
        onChange={(e) => setPublicationYear(e.target.value)}
      />
      <br />
      <button onClick={handleUpload}>Upload</button>
      <p>{uploadStatus}</p>
      {downloadLink && (
        <p>
          Download Link:{' '}
          <a href={downloadLink} target="_blank" rel="noopener noreferrer">
            {downloadLink}
          </a>
        </p>
      )}
    </div>
  );
};

export default UploadBook;
