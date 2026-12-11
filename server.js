const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Serve static assets from root (matches GitHub Pages structure)
app.use(
  express.static(__dirname, {
    etag: true,
    maxAge: 0,
    index: 'index.html',
  })
);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`NMMS ZP Beed server running at http://${HOST}:${PORT}`);
});
