const express = require('express');
const app = express();
const productsRouter = require('./routes/products');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Neighborhood Food Store Network API');
});

app.use('/products', productsRouter);

const port = 3000;
app.listen(port, () => {
  console.log(`Food Store API running at http://localhost:${port}`);
});
