require('dotenv').config();

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = 3000;

// Parse JSON bodies for API requests
app.use(express.json());

// Route /api/:name → api/:name.js
app.all('/api/:name', async (req, res) => {
  try {
    const handler = require(path.join(__dirname, 'api', req.params.name));
    await handler(req, res);
  } catch (err) {
    console.error('API error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

// Serve static site files (index.html, styles.css, assets)
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`\n  Site:   http://localhost:${PORT}`);
  console.log(`  API:    http://localhost:${PORT}/api/chat`);
  console.log(`\n  Press Ctrl+C to stop.\n`);
});
