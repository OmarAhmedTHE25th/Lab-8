const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Lightweight CORS middleware for frontend integration
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// In-memory storage using JavaScript arrays and objects
let nextPostId = 3;
let nextCommentId = 3;

const posts = [
  {
    id: 1,
    title: "Welcome to Mini-Twitter",
    name: "Welcome to Mini-Twitter",
    content: "This is the first post served from our Node.js & Express backend!",
    createdAt: "2026-11-27T18:00:00.000Z",
    updatedAt: "2026-11-27T18:00:00.000Z",
  },
  {
    id: 2,
    title: "CSE343 Lab 8",
    name: "CSE343 Lab 8",
    content: "Building REST APIs with Express using in-memory arrays and objects.",
    createdAt: "2026-11-27T18:05:00.000Z",
    updatedAt: "2026-11-27T18:05:00.000Z",
  },
];

const comments = [
  {
    id: 1,
    postId: 1,
    author: "Omar",
    comment: "Great to see the API working!",
    createdAt: "2026-11-27T18:10:00.000Z",
  },
  {
    id: 2,
    postId: 1,
    author: "Sara",
    comment: "Express makes routing super clean.",
    createdAt: "2026-11-27T18:12:00.000Z",
  },
];

/**
 * Find a post by numeric ID, or send a 404 JSON error if not found.
 * @param {string|number} rawId
 * @param {import("express").Response} res
 * @returns {object|null}
 */
function findPostOr404(rawId, res) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid post ID. Must be a positive integer." });
    return null;
  }
  const post = posts.find((p) => p.id === id);
  if (!post) {
    res.status(404).json({ error: `Post with ID ${id} not found.` });
    return null;
  }
  return post;
}

// Root health / welcome endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Mini-Twitter REST API (CSE343 Lab 8)",
    documentation: `http://localhost:${PORT}/docs`,
    endpoints: [
      "GET /posts",
      "GET /posts/:id",
      "POST /posts",
      "PUT /posts/:id",
      "PATCH /posts/:id",
      "DELETE /posts/:id",
      "GET /posts/:id/comments",
      "POST /posts/:id/comments",
    ],
  });
});

// Interactive API Documentation page
app.get("/docs", (req, res) => {
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mini-Twitter API Documentation - CSE343 Lab 8</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0f172a; color: #e2e8f0; margin: 0; padding: 32px; line-height: 1.6; }
    .container { max-width: 960px; margin: 0 auto; }
    h1 { color: #38bdf8; margin-bottom: 4px; }
    .subtitle { color: #94a3b8; margin-bottom: 28px; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 18px 22px; margin-bottom: 16px; }
    .endpoint-header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
    .method { font-weight: 700; font-size: 13px; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; }
    .GET { background: #0284c7; color: #fff; }
    .POST { background: #16a34a; color: #fff; }
    .PUT, .PATCH { background: #d97706; color: #fff; }
    .DELETE { background: #dc2626; color: #fff; }
    .path { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 15px; color: #f8fafc; font-weight: 600; }
    pre { background: #0b1120; padding: 12px; border-radius: 8px; overflow-x: auto; font-size: 13px; color: #cbd5e1; border: 1px solid #1e293b; }
    .meta { color: #94a3b8; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Mini-Twitter REST API Documentation</h1>
    <p class="subtitle">CSE343 Web Development &mdash; Lab 8 (Node.js &amp; Express Backend) &bull; Base URL: <code>http://localhost:${PORT}</code></p>

    <div class="card">
      <div class="endpoint-header"><span class="method GET">GET</span><span class="path">/posts</span></div>
      <p class="meta">Retrieve all posts. Supports optional query parameters <code>?search=keyword</code> and <code>?order=asc|desc</code>.</p>
      <pre>Response 200 OK: [ { "id": 1, "title": "...", "content": "...", "createdAt": "..." } ]</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method GET">GET</span><span class="path">/posts/:id</span></div>
      <p class="meta">Retrieve a single post by its numeric ID.</p>
      <pre>Response 200 OK: { "id": 1, "title": "...", "content": "...", "createdAt": "..." }</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method POST">POST</span><span class="path">/posts</span></div>
      <p class="meta">Create a new post. Accepts <code>title</code> (or <code>name</code>) and <code>content</code> in JSON body.</p>
      <pre>Request Body: { "title": "My Post", "content": "Hello Express!" }
Response 201 Created: { "id": 3, "title": "My Post", "name": "My Post", "content": "Hello Express!", ... }</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method PUT">PUT</span><span class="path">/posts/:id</span></div>
      <p class="meta">Edit/replace an existing post's <code>title</code> (or <code>name</code>) and <code>content</code>.</p>
      <pre>Request Body: { "title": "Updated Title", "content": "Updated content" }
Response 200 OK: { "id": 1, "title": "Updated Title", "content": "Updated content", ... }</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method DELETE">DELETE</span><span class="path">/posts/:id</span></div>
      <p class="meta">Delete a post by ID along with its associated comments.</p>
      <pre>Response 200 OK: { "message": "Post 1 deleted successfully.", "deletedPost": { ... } }</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method GET">GET</span><span class="path">/posts/:id/comments</span></div>
      <p class="meta">Read all comments belonging to a specific post.</p>
      <pre>Response 200 OK: [ { "id": 1, "postId": 1, "author": "Omar", "comment": "...", "createdAt": "..." } ]</pre>
    </div>

    <div class="card">
      <div class="endpoint-header"><span class="method POST">POST</span><span class="path">/posts/:id/comments</span></div>
      <p class="meta">Add a new comment to a specific post. Accepts <code>comment</code> (or <code>content</code>) and optional <code>author</code>.</p>
      <pre>Request Body: { "author": "Omar", "comment": "Nice post!" }
Response 201 Created: { "id": 3, "postId": 1, "author": "Omar", "comment": "Nice post!", ... }</pre>
    </div>
  </div>
</body>
</html>`);
});

// READ all posts
app.get("/posts", (req, res) => {
  let result = [...posts];

  if (req.query.search) {
    const q = String(req.query.search).toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    );
  }

  if (req.query.order === "desc") {
    result.sort((a, b) => b.id - a.id);
  }

  res.json(result);
});

// READ single post by ID
app.get("/posts/:id", (req, res) => {
  const post = findPostOr404(req.params.id, res);
  if (!post) return;
  res.json(post);
});

// CREATE a new post
app.post("/posts", (req, res) => {
  const title = req.body.title ?? req.body.name;
  const content = req.body.content;

  if (!title || !content) {
    return res.status(400).json({
      error: "Both 'title' (or 'name') and 'content' are required.",
    });
  }

  const now = new Date().toISOString();
  const newPost = {
    id: nextPostId++,
    title: String(title),
    name: String(title),
    content: String(content),
    createdAt: now,
    updatedAt: now,
  };

  posts.push(newPost);
  console.log(`Added new post: ${JSON.stringify(newPost)}`);
  res.status(201).json(newPost);
});

// UPDATE (edit) an existing post (full or partial)
function updatePostHandler(req, res) {
  const post = findPostOr404(req.params.id, res);
  if (!post) return;

  const newTitle = req.body.title ?? req.body.name;
  const newContent = req.body.content;

  if (req.method === "PUT" && (!newTitle || !newContent)) {
    return res.status(400).json({
      error: "PUT requires both 'title' (or 'name') and 'content'.",
    });
  }

  if (newTitle !== undefined) {
    post.title = String(newTitle);
    post.name = String(newTitle);
  }
  if (newContent !== undefined) {
    post.content = String(newContent);
  }
  post.updatedAt = new Date().toISOString();

  res.json(post);
}

app.put("/posts/:id", updatePostHandler);
app.patch("/posts/:id", updatePostHandler);

// DELETE a post and its associated comments
app.delete("/posts/:id", (req, res) => {
  const post = findPostOr404(req.params.id, res);
  if (!post) return;

  const index = posts.findIndex((p) => p.id === post.id);
  const [deletedPost] = posts.splice(index, 1);

  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === post.id) {
      comments.splice(i, 1);
    }
  }

  res.json({
    message: `Post ${post.id} deleted successfully.`,
    deletedPost,
  });
});

// READ comments for a specific post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPostOr404(req.params.id, res);
  if (!post) return;

  const postComments = comments.filter((c) => c.postId === post.id);
  res.json(postComments);
});

// CREATE a comment on a specific post
app.post("/posts/:id/comments", (req, res) => {
  const post = findPostOr404(req.params.id, res);
  if (!post) return;

  const text = req.body.comment ?? req.body.content;
  const author = req.body.author || "Anonymous";

  if (!text) {
    return res.status(400).json({
      error: "'comment' (or 'content') is required.",
    });
  }

  const newComment = {
    id: nextCommentId++,
    postId: post.id,
    author: String(author),
    comment: String(text),
    createdAt: new Date().toISOString(),
  };

  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Documentation available at http://localhost:${PORT}/docs`);
});
