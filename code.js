const express = require('express');
const app = express();

// Set port
const PORT = process.env.PORT || 3000;

/* ======================
   Basic Routes
====================== */

// Root route
app.get('/', (req, res) => {
  res.send('Hello World');
});

// About route
app.get('/about', (req, res) => {
  res.send('About page');
});

/* ======================
   Conditional Routing
====================== */

app.get('/foo', (req, res, next) => {
  if (Math.random() > 0.5) {
    res.send('sometimes this');
  } else {
    next();
  }
});

app.get('/foo', (req, res) => {
  res.send('and sometimes that');
});

/* ======================
   Regular Expression Route
====================== */

// Matches /user/name and /username
app.get(/^/user(name)?$/, (req, res) => {
  res.send('User route matched using regex');
});

/* ======================
   Dynamic Route Parameter
====================== */

app.get('/user/:username', (req, res) => {
  const username = req.params.username;
  res.send(`Hello ${username}`);
});

/* ======================
   Query String Handling
====================== */

app.get('/get', (req, res) => {
  console.log(req.query);
  res.send('Query parameters received');
});

/* ======================
   404 Error Handler
====================== */

app.use((req, res) => {
  res.status(404).send('404 - Not Found');
});

/* ======================
   Server Activation
====================== */

app.listen(PORT, () => {
  console.log(`Server running successfully on port ${PORT}`);
});
