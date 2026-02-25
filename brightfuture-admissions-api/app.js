const express = require('express');
const { body, validationResult } = require('express-validator');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();

app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'BrightFuture Admissions API',
      version: '1.0.0',
      description: 'University admissions system with request validation',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const applicationValidation = [
  body('name')
    .isString()
    .notEmpty()
    .withMessage('Name is required'),
  body('email')
    .isEmail()
    .withMessage('Valid email is required'),
  body('birthdate')
    .isISO8601()
    .withMessage('Birthdate must be a valid date (YYYY-MM-DD)'),
  body('grades')
    .isArray({ min: 1 })
    .withMessage('At least one grade is required'),
  body('grades.*')
    .isNumeric()
    .withMessage('All grades must be numbers'),
  body('essay')
    .isLength({ min: 100 })
    .withMessage('Essay must be at least 100 characters'),
  body('recommendationLetter')
    .isURL()
    .withMessage('A valid recommendation letter link is required'),
  body('portfolioLink')
    .isURL()
    .withMessage('A valid portfolio link is required for art applicants')
];

app.get('/', (req, res) => {
  res.send('Welcome to BrightFuture University Admissions System');
});

/**
 * @swagger
 * /apply:
 *   post:
 *     summary: Submit university application
 *     tags: [Applications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - birthdate
 *               - grades
 *               - essay
 *               - recommendationLetter
 *               - portfolioLink
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sarah Johnson
 *               email:
 *                 type: string
 *                 format: email
 *                 example: sarah@example.com
 *               birthdate:
 *                 type: string
 *                 format: date
 *                 example: 2005-03-15
 *               grades:
 *                 type: array
 *                 items:
 *                   type: number
 *                 example: [85, 90, 88, 92]
 *               essay:
 *                 type: string
 *                 minLength: 100
 *                 example: I am passionate about computer science...
 *               recommendationLetter:
 *                 type: string
 *                 format: uri
 *                 example: https://example.com/recommendation.pdf
 *               portfolioLink:
 *                 type: string
 *                 format: uri
 *                 example: https://github.com/sarahjohnson
 *     responses:
 *       200:
 *         description: Application received
 *       400:
 *         description: Validation errors
 */
app.post('/apply', applicationValidation, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  res.json({ 
    status: 'Application received!',
    applicant: req.body.name
  });
});

const port = 3000;
app.listen(port, () => {
  console.log(`Admissions system running at http://localhost:${port}`);
});
