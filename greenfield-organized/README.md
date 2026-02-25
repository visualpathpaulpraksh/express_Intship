# Greenfield Community Center - Organized Structure

A modular, scalable Express.js web server for the Greenfield Community Center.

## Project Structure

```
greenfield-organized/
├── app.js                 # Main application entry point
├── package.json           # Project metadata and dependencies
├── routes/                # Route definitions
│   ├── events.js
│   ├── classes.js
│   └── contact.js
├── public/                # Static files (CSS, images, JS)
└── README.md              # Project documentation
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Server

```bash
npm start
```

Or:
```bash
node app.js
```

## Available Routes

- `GET /` - Welcome message
- `GET /events` - List of upcoming events
- `GET /classes` - List of available classes
- `GET /contact` - Contact information (email and phone)

## Testing

Open your browser and visit:
- http://localhost:3000/
- http://localhost:3000/events
- http://localhost:3000/classes
- http://localhost:3000/contact

## Benefits of This Structure

- **Modular**: Each route is in its own file
- **Scalable**: Easy to add new features without cluttering code
- **Maintainable**: Simple to debug and update
- **Team-friendly**: Multiple developers can work on different routes
