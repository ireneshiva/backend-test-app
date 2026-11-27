# Backend Test App

A REST API built with Node.js, Express, TypeScript, and MongoDB for managing articles.

## Technologies

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose

---

# Prerequisites

Before running the application, make sure you have installed:

- Node.js
- npm
- MongoDB Community Server

Verify your installation:

```bash
node -v
npm -v
mongod --version
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
cd backend-test-app
```

Install dependencies:

```bash
npm install
```

---

# Configuration

Create a `.env` file in the project root:

```env
PORT=....
MONGODB_URI=mongodb://....
```

---

# Running MongoDB

Start MongoDB locally:

```bash
mongod
```

By default, MongoDB will be available at:

```text
mongodb://localhost:27017
```

---

# Running the Application

Start the development server:

```bash
npm run dev
```

If everything is configured correctly, you should see:

```text
Server running on port 3000
MongoDB connected
```

---

# API Endpoints

## Create an Article

**POST** `/articles`

Request body:

```json
{
  "title": "My First Article",
  "content": "Lorem ipsum",
  "status": "draft"
}
```

Response:

```json
{
  "_id": "...",
  "title": "My First Article",
  "content": "Lorem ipsum",
  "author": "Brian Fox",
  "status": "draft"
}
```

---

## Get All Articles

**GET** `/articles`

- Only published articles are returned by the article listing endpoint.
  The specification explicitly refers to "public posts", therefore draft articles are considered non-public content and are excluded from the results until they are published.

---

## Get an Article by ID

**GET** `/articles/:id`

- Only published articles are returned by the article listing endpoint.
  The specification explicitly refers to "public posts", therefore draft articles are considered non-public content and are excluded from the results until they are published.

---

## Publish an Article

**PATCH** `/articles/:id/publish`

Changes the article status from:

```text
draft → published
```

If the article has already been published:

```json
{
  "message": "Article already published"
}
```

---

## Delete an Article

**DELETE** `/articles/:id`

Response:

```http
204 No Content
```

---

# Project Structure

```text
src
├── controllers
│   └── article.controller.ts
│
├── errors
│   └── AppError.ts
│
├── middleware
│   ├── error.middleware.ts
│   └── validator.middleware.ts
│
├── models
│   └── Article.ts
│
├── routes
│   └── article.routes.ts
│
├── services
│   └── article.service.ts
│
├── types
│   └── article.types.ts
│
├── utils
│   ├── apiResponse.ts
│   └── asyncHandler.ts
│
├── app.ts
└── server.ts
```

---

# Design Decisions

## Naming: "Article" instead of "Post"

The original exercise used the term `Post`. During development, the domain model was renamed to `Article`.

Reasons:

- Avoid confusion with the HTTP `POST` method.
- Improve readability when discussing API endpoints and business concepts.
- Make the domain language more explicit and self-descriptive.

For example:

```text
POST /articles
```

is easier to understand than:

```text
POST /posts
```

because the HTTP verb and the resource represent different concepts.


## Controller-Service Separation

Business logic is implemented within the service layer, while controllers are responsible only for handling HTTP requests and responses.

Benefits:

- Cleaner controllers
- Better separation of concerns
- Easier testing
- More maintainable and scalable architecture

---

## Centralized Error Handling

Errors are managed through:

- A custom `AppError` class
- A global error-handling middleware

This approach ensures consistent error responses across the application and prevents duplicated error-handling logic.

Example:

```json
{
  "message": "Article not found"
}
```

---

## Mongoose for Data Access

Mongoose was chosen because it provides:

- Schema definitions
- Built-in validation
- Strong TypeScript integration
- A straightforward API for MongoDB operations

---

## Article Status as an Enum

The `status` field is restricted to a predefined set of values:

```ts
enum ArticleStatus {
  DRAFT = "draft",
  PUBLISHED = "published"
}
```

Reasons:

- Prevents invalid values
- Improves type safety
- Clearly documents the supported states

---

## Default Author

All articles are created with:

```text
Brian Fox
```

regardless of any value provided by the client.

This decision simulates a business rule where the author is determined by the system rather than user input.

---

## Hashtag Filtering Strategy

The article listing endpoint supports filtering by one or more hashtags through query parameters.

Example:

```http
GET /articles?hashtags=nodejs,typescript
```

The implementation uses MongoDB's `$all` operator:

```js
{
  hashtags: {
    $all: ["nodejs", "typescript"]
  }
}
```

This approach was intentionally chosen instead of using `$in`.

Using `$all` ensures that an article must contain all requested hashtags to be included in the result set, providing more precise filtering and matching typical user search expectations.

For example:

- Searching for `nodejs,typescript` will return an article containing both hashtags.
- An article containing only `nodejs` will not be returned.
- An article containing only `typescript` will not be returned.

This design allows the API to support more accurate content discovery while remaining easy to extend with additional filters in the future.

## HTTP Status Codes

| Operation | Status Code |
|------------|------------|
| Create Article | 201 Created |
| Retrieve Article(s) | 200 OK |
| Publish Article | 200 OK |
| Delete Article | 204 No Content |
| Resource Not Found | 404 Not Found |
| Validation Error | 400 Bad Request |
| Server Error | 500 Internal Server Error |

---

# Assumptions

- Every article is authored by **Brian Fox**.
- An article can only transition from `draft` to `published`.
- Published articles cannot be reverted back to `draft`.
- Data persistence is handled through a local MongoDB instance.
- Authentication and authorization have been intentionally omitted to keep the exercise focused on API design and business logic.

---
