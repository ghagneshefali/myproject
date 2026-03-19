const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// API endpoints
app.get('/api/time', (req, res) => {
  res.json({ time: new Date().toLocaleString(), message: 'Server is live!' });
});

app.get('/api/stats', (req, res) => {
  res.json({ uptime: process.uptime().toFixed(0) + 's', memory: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2) + ' MB', node: process.version });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
