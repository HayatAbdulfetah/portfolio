# Hayat Portfolio

A responsive personal portfolio website built with a static frontend and a lightweight Node.js + Express backend for contact form submissions.

## Overview

This project includes:
- A responsive portfolio landing page with sections for Home, About, Skills, Projects, Profile, and Contact.
- A contact form that submits messages to an Express API endpoint.
- Simple JSON persistence using `messages.json`.
- A Node.js server in `server.js` that serves the frontend and exposes API routes.

## Features

- Responsive navigation menu and smooth scrolling
- Read-more toggle for the About section
- Project cards with click interaction
- Contact form submission with client-side validation
- Backend API for storing and retrieving contact messages

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm available in your terminal

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm start
```

Open `http://localhost:3000` in your browser.

### Development mode

```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when `server.js` changes.

## API

### Submit a contact message

- Endpoint: `POST /api/contact`
- Request body: JSON with `name`, `email`, and `message`
- Example:

```json
{
  "name": "Hayat",
  "email": "hayat@example.com",
  "message": "Hello from the portfolio!"
}
```

### Retrieve saved messages

- Endpoint: `GET /api/messages`
- Response: JSON array of saved messages

## Project Structure

- `index.html` — portfolio frontend
- `style.css` — styling for the site
- `script.js` — frontend interactivity and contact form logic
- `server.js` — Express server and API routes
- `package.json` — project metadata and scripts
- `messages.json` — saved contact messages

## Notes

- The contact form requires the Node.js server to be running, otherwise it cannot submit messages.
- `messages.json` stores submitted messages locally.

## License

This project is licensed under the MIT License.
