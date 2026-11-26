# Articles API

A REST API built with Node.js, Express, TypeScript, and MongoDB for managing articles.

The application supports creating, retrieving, publishing, and deleting articles while following a production-oriented structure with separated layers, request validation, and centralized error handling.

## Features

- Create articles
- Retrieve all articles
- Retrieve an article by ID
- Publish an article
- Delete an article
- Request validation
- Centralized error handling
- Service layer for business logic

## Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd backend-test-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/articles-db
```

### Run MongoDB

Make sure your MongoDB instance is running.

### Run the application

Development mode:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the compiled version:

```bash
npm start
```

The API will be available at:

```text
http://localhost:3000
```

## Project Structure

```text
src/
├── controllers/
│   └── article.controller.ts
├── middleware/
│   ├── error.middleware.ts
│   └── validation.middleware.ts
├── models/
│   └── article.model.ts
├── routes/
│   └── article.routes.ts
├── services/
│   └── article.service.ts
├── validators/
│   └── article.validator.ts
├── utils/
│   └── AppError.ts
├── app.ts
└── server.ts
```

## Design Decisions

- Business logic is placed in a dedicated service layer to keep controllers lightweight.
- Errors are handled through a centralized middleware to provide consistent API responses.
- The `status` field is implemented as an enum (`draft` | `published`) to ensure valid article states.
- Publishing an article is exposed through a dedicated endpoint as it represents a business action rather than a generic update.
- The project follows a layered architecture to improve maintainability and scalability.