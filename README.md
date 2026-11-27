# CSE343 Lab 8 — Mini-Twitter Node.js & Express Backend

A RESTful backend server built with **Node.js** and **Express.js** for the **Mini-Twitter** application, using in-memory JavaScript arrays and objects for storage.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js (`v5`)
- **Storage:** In-memory JavaScript arrays (`posts`, `comments`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The server runs on `http://localhost:3000`.  
Interactive HTML API documentation is also available at `http://localhost:3000/docs`.

---

## API Documentation

### Base URL

```
http://localhost:3000
```

### Data Models

#### Post
```json
{
  "id": 1,
  "title": "Welcome to Mini-Twitter",
  "name": "Welcome to Mini-Twitter",
  "content": "This is the first post served from our Node.js & Express backend!",
  "createdAt": "2026-11-27T18:00:00.000Z",
  "updatedAt": "2026-11-27T18:00:00.000Z"
}
```

#### Comment
```json
{
  "id": 1,
  "postId": 1,
  "author": "Omar",
  "comment": "Great to see the API working!",
  "createdAt": "2026-11-27T18:10:00.000Z"
}
```

---

### Endpoints Summary

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API health check and endpoint list | `200 OK` |
| `GET` | `/docs` | Interactive HTML API documentation | `200 OK` |
| `GET` | `/posts` | Read all posts (supports `?search=` and `?order=desc`) | `200 OK` |
| `GET` | `/posts/:id` | Read a single post by ID | `200 OK` |
| `POST` | `/posts` | Upload/create a new post | `201 Created` |
| `PUT` | `/posts/:id` | Edit/replace an existing post | `200 OK` |
| `PATCH` | `/posts/:id` | Partially update an existing post | `200 OK` |
| `DELETE` | `/posts/:id` | Delete a post and its comments | `200 OK` |
| `GET` | `/posts/:id/comments` | Read all comments for a post | `200 OK` |
| `POST` | `/posts/:id/comments` | Add a comment to a post | `201 Created` |

---

### Endpoint Details

#### 1. Get All Posts
- **URL:** `GET /posts`
- **Query Parameters (optional):**
  - `search` — Case-insensitive filter on `title` or `content`
  - `order` — Set to `desc` to sort newest-first
- **Example:**
  ```bash
  curl http://localhost:3000/posts
  ```

#### 2. Get Post by ID
- **URL:** `GET /posts/:id`
- **Path Parameters:** `id` (integer)
- **Example:**
  ```bash
  curl http://localhost:3000/posts/1
  ```
- **Error Responses:** `400 Bad Request` (invalid ID), `404 Not Found` (post does not exist)

#### 3. Create a Post
- **URL:** `POST /posts`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "title": "Hello Node.js",
    "content": "My first Express POST request"
  }
  ```
  *(Also accepts `name` instead of `title` for frontend compatibility.)*
- **Example:**
  ```bash
  curl -X POST http://localhost:3000/posts \
    -H "Content-Type: application/json" \
    -d '{"title":"Hello Node.js","content":"My first Express POST request"}'
  ```
- **Response (`201 Created`):**
  ```json
  {
    "id": 3,
    "title": "Hello Node.js",
    "name": "Hello Node.js",
    "content": "My first Express POST request",
    "createdAt": "2026-11-27T18:50:00.000Z",
    "updatedAt": "2026-11-27T18:50:00.000Z"
  }
  ```

#### 4. Edit a Post
- **URL:** `PUT /posts/:id` (or `PATCH /posts/:id` for partial updates)
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "title": "Updated Post Title",
    "content": "Updated post content"
  }
  ```
- **Example:**
  ```bash
  curl -X PUT http://localhost:3000/posts/3 \
    -H "Content-Type: application/json" \
    -d '{"title":"Updated Post Title","content":"Updated post content"}'
  ```

#### 5. Delete a Post
- **URL:** `DELETE /posts/:id`
- **Example:**
  ```bash
  curl -X DELETE http://localhost:3000/posts/3
  ```
- **Response (`200 OK`):**
  ```json
  {
    "message": "Post 3 deleted successfully.",
    "deletedPost": { ... }
  }
  ```

#### 6. Read Post Comments
- **URL:** `GET /posts/:id/comments`
- **Example:**
  ```bash
  curl http://localhost:3000/posts/1/comments
  ```

#### 7. Add a Comment to a Post
- **URL:** `POST /posts/:id/comments`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "author": "Omar",
    "comment": "Awesome post!"
  }
  ```
  *(Also accepts `content` instead of `comment`; `author` defaults to `"Anonymous"`.)*
- **Example:**
  ```bash
  curl -X POST http://localhost:3000/posts/1/comments \
    -H "Content-Type: application/json" \
    -d '{"author":"Omar","comment":"Awesome post!"}'
  ```
