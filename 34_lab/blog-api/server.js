const express = require("express");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory database
let blogs = [];

/*
Blog Structure:
{
    id: string,
    title: string,
    content: string,
    author: string,
    createdAt: Date
}
*/

//////////////////////////////////////////////////
// 1. CREATE BLOG
//////////////////////////////////////////////////
app.post("/blogs", (req, res) => {
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({
            message: "Title, content, and author are required"
        });
    }

    const newBlog = {
        id: uuidv4(),
        title,
        content,
        author,
        createdAt: new Date()
    };

    blogs.push(newBlog);

    res.status(201).json({
        message: "Blog created successfully",
        blog: newBlog
    });
});

//////////////////////////////////////////////////
// 2. GET ALL BLOGS
//////////////////////////////////////////////////
app.get("/blogs", (req, res) => {
    res.json({
        count: blogs.length,
        blogs
    });
});

//////////////////////////////////////////////////
// 3. GET SINGLE BLOG
//////////////////////////////////////////////////
app.get("/blogs/:id", (req, res) => {
    const { id } = req.params;

    const blog = blogs.find(b => b.id === id);

    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
});

//////////////////////////////////////////////////
// 4. UPDATE BLOG
//////////////////////////////////////////////////
app.put("/blogs/:id", (req, res) => {
    const { id } = req.params;
    const { title, content, author } = req.body;

    const blog = blogs.find(b => b.id === id);

    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }

    // Update only provided fields
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (author) blog.author = author;

    res.json({
        message: "Blog updated successfully",
        blog
    });
});

//////////////////////////////////////////////////
// 5. DELETE BLOG
//////////////////////////////////////////////////
app.delete("/blogs/:id", (req, res) => {
    const { id } = req.params;

    const index = blogs.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }

    const deletedBlog = blogs.splice(index, 1);

    res.json({
        message: "Blog deleted successfully",
        blog: deletedBlog[0]
    });
});

//////////////////////////////////////////////////
// START SERVER
//////////////////////////////////////////////////
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});