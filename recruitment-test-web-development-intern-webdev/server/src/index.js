const express = require('express');
const cors = require('cors');
const database = require('./database');
const app = express();
const port = 3000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/users', (req, res) => {
  res.json(database.users);
});

app.listen(port, () => {
  console.log(`[Index] App listening at http://localhost:${port}`);
});
