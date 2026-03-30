const express = require('express');
const app = express();
const PORT = 5000;
app.use(express.json());
const books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        price: 35.00
    },
    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        price: 42.50
    },
    {
        id: 3,
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        price: 29.99
    }
];
app.get("/books", (req, res) => {
    res.status(200).json(books)
})
app.post("/create/book", (req, res) => {
    const { id, title, author, price } = req.body;
    const isExisted = books.find((elem) => {
        return elem.id === id;
    })
    if (!isExisted) {
        books.push({ id, title, author, price });
        res.status(201).json({
            message: "Book added successfully",
            data: books
        })
    }
    else {
        res.status(409).json({ message: "The ID already exists" })
    }
})
app.put("/update/book/:id", (req, res) => {
    const { id } = req.params;
    const isExisted = books.find((elem) => {
        return elem.id === +id;
    })
    if (isExisted) {
        const { title, price } = req.body;
        if (title) isExisted.title = title;
        if (price) isExisted.price = price;
        res.status(200).json({ message: "Update successfully", data: books })
    } else {
        res.status(404).json({ message: "The ID does not exist" })
    }
})
app.delete("/delete/book/:id", (req, res) => {
    const { id } = (req.params);
    const bookIndex = books.findIndex((elem) => { return elem.id === +id; })
    if (bookIndex !== -1) {
        books.splice(bookIndex, 1)
        res.status(200).json({ message: "Deleted successfully", data: books })
    } else {
        res.status(404).json({ message: "The ID does not exist" })
    }
})
app.get("/book", (req, res) => {
    const { author, price } = req.query;
    let filteredBooks = [...books];
    if (author) {
        filteredBooks = filteredBooks.filter(book => 
            book.author.toLowerCase() === author.toLowerCase()
        );
    }
    if (price) {
        filteredBooks = filteredBooks.filter(book => 
            book.price === +price
        );
    }
    res.status(200).json(filteredBooks);
});















app.listen(PORT, () => {
    console.log(`server run on http://localhost:${PORT}`)})