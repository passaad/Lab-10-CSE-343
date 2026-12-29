const express = require('express');
const app = express();

app.use(express.json());

const Books = require('./BookSchema');

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/books", async (req, res) => {
  const books = await Books.find();
  res.send(books);
});

app.get("/books/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }
    res.send(book);
  } catch (error) {
    res.status(400).send("Invalid Book ID");
  }
});

app.post("/books", async (req, res) => {
  if (!req.body || !req.body.title || !req.body.author) {
    return res.status(400).send("Title and author are required");
  }

  const newBook = await Books.create({
    title: req.body.title,
    author: req.body.author,
    year: req.body.year
  });

  res.status(201).send(newBook);
});

app.delete("/books/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }

    await book.deleteOne();
    res.send("Book deleted");
  } catch (error) {
    res.status(400).send("Invalid Book ID");
  }
});

module.exports = app;