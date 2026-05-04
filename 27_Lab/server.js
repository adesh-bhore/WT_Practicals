const http = require("http");
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const PORT = 3000;
const db = new DatabaseSync(path.join(__dirname, "library.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS books (
        book_id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        year INTEGER NOT NULL
    )
`);

const countResult = db.prepare("SELECT COUNT(*) AS total FROM books").get();

if (countResult.total === 0) {
    const insertSample = db.prepare(
        "INSERT INTO books (book_id, title, author, year) VALUES (?, ?, ?, ?)"
    );

    insertSample.run(1, "The Alchemist", "Paulo Coelho", 1988);
    insertSample.run(2, "Wings of Fire", "A. P. J. Abdul Kalam", 1999);
    insertSample.run(3, "Clean Code", "Robert C. Martin", 2008);
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
        return serveFile(res, path.join(__dirname, "public", "index.html"), "text/html");
    }

    if (req.method === "GET" && url.pathname === "/styles.css") {
        return serveFile(res, path.join(__dirname, "public", "styles.css"), "text/css");
    }

    if (req.method === "GET" && url.pathname === "/script.js") {
        return serveFile(res, path.join(__dirname, "public", "script.js"), "application/javascript");
    }

    if (req.method === "GET" && url.pathname === "/api/books") {
        const books = db.prepare("SELECT * FROM books ORDER BY book_id").all();
        return sendJson(res, 200, books);
    }

    if (req.method === "POST" && url.pathname === "/api/books") {
        try {
            const body = await readJsonBody(req);
            const bookId = Number(body.book_id);
            const title = String(body.title || "").trim();
            const author = String(body.author || "").trim();
            const year = Number(body.year);

            if (
                !Number.isInteger(bookId) ||
                !title ||
                !author ||
                !Number.isInteger(year) ||
                year <= 0
            ) {
                return sendJson(res, 400, {
                    message: "Valid book_id, title, author and year are required"
                });
            }

            const insertBook = db.prepare(
                "INSERT INTO books (book_id, title, author, year) VALUES (?, ?, ?, ?)"
            );

            insertBook.run(bookId, title, author, year);

            return sendJson(res, 201, {
                message: "Book added successfully"
            });
        } catch (error) {
            return sendJson(res, 400, {
                message: "Unable to add book",
                error: error.message
            });
        }
    }

    sendJson(res, 404, { message: "Route not found" });
});

server.listen(PORT, () => {
    console.log(`Library Book Manager running at http://localhost:${PORT}`);
});

function serveFile(res, filePath, contentType) {
    fs.readFile(filePath, "utf8", (error, data) => {
        if (error) {
            sendJson(res, 500, { message: "Unable to load file" });
            return;
        }

        res.writeHead(200, { "Content-Type": contentType });
        res.end(data);
    });
}

function sendJson(res, statusCode, payload) {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body || "{}"));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}
