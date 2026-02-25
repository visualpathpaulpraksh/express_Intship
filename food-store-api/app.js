const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const app = express();
const productsRouter = require('./routes/products');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Neighborhood Food Store Network API');
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/products', productsRouter);

const port = 3000;
app.listen(port, () => {
  console.log(`Food Store API running at http://localhost:${port}`);
});
