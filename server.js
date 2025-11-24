const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/catalog-service', (req, res) => {
  res.send('Catalog Service Endpoint');
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

module.exports = app;