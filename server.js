const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS
app.use(cors());

// Home Route
app.get('/', (req, res) => {
  res.send('Timestamp Microservice');
});

// Current Time Route
app.get('/api', (req, res) => {
  const date = new Date();

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Date Route
app.get('/api/:date', (req, res) => {
  const dateString = req.params.date;

  let date;

  // Check if unix timestamp
  if (/^\d+$/.test(dateString)) {
    date = new Date(parseInt(dateString));
  } else {
    date = new Date(dateString);
  }

  // Invalid date check
  if (date.toString() === 'Invalid Date') {
    return res.json({
      error: 'Invalid Date'
    });
  }

  // Return valid response
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Start Server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});