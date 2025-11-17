const express = require('express');
const db = require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
// Get all cars
app.get('/cars', (req, res) => {
  db.query('SELECT * FROM cars', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Register new user
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword], (err) => {
      if (err) {
        console.error(err);
        return res.status(400).send('Registration failed');
      }
      res.send('User registered');
    });
  });
  
  // Login user
  app.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
      if (err) return res.status(500).send('Error during login');
      if (results.length === 0) return res.status(400).send('User not found');
  
      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).send('Incorrect password');
  
      res.send('Login successful');
    });
  });
  
// Add a car
app.post('/cars', (req, res) => {
  const { brand, model, year, price, image } = req.body;
  const query = 'INSERT INTO cars (brand, model, year, price, image) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [brand, model, year, price, image], (err) => {
    if (err) throw err;
    res.sendStatus(200);
  });
});

// Delete a car
app.delete('/cars/:id', (req, res) => {
  db.query('DELETE FROM cars WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.sendStatus(200);
  });
});

// Book a car (delete)
app.post('/cars/book/:id', (req, res) => {
  db.query('DELETE FROM cars WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.sendStatus(200);
  });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
