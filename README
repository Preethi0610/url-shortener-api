# URL Shortener API

A backend REST API that converts long URLs into short, shareable links — built as Day 1 of a 7-day backend mastery challenge.

## Features
- Shorten any valid URL into a unique 6-character code
- Redirect short links to their original URL
- Automatic click tracking per link
- Duplicate URL detection (returns existing short code instead of creating duplicates)
- Input validation for malformed URLs
- Centralized error handling & 404 middleware
- MongoDB Atlas (cloud) for persistent storage

## Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- nanoid (short code generation)
- dotenv (environment config)

## API Endpoints
| Method | Endpoint          | Description                  |
|--------|-------------------|-------------------------------|
| POST   | `/api/shorten`    | Create a short URL            |
| GET    | `/:shortCode`     | Redirect to the original URL  |

## Setup
\`\`\`bash
npm install
# create a .env file with MONGODB_URI and PORT
npm run dev
\`\`\`