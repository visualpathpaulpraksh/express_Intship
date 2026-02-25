const express = require('express');
const swaggerUI = require ("swagger-ui-express");
const swaggerSpecs = require('./config/swagger').specs;
const app = express();
const eventsRouter = require('./routes/events');
const classesRouter = require('./routes/classes');
const contactRouter = require('./routes/contact');

app.use(express.json());
app.use(express.static('public'));
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpecs));

app.get('/', (req, res) => {
  res.send('Welcome to Greenfield Community Center!');
});

app.use('/events', eventsRouter);
app.use('/classes', classesRouter);
app.use('/contact', contactRouter);

const port = 3000;
app.listen(port, () => {
  console.log(`Community Center server running at http://localhost:${port}`);
});
