const express = require('express');
const app = express();
const port = 3001;

app.get('/time', (req, res) => {
  res.json({ currentTime: new Date().toISOString() });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(port, () => {
  console.log(`Time service running on port ${port}`);
});