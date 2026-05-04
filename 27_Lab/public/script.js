const form = document.getElementById("book-form");
const bookList = document.getElementById("book-list");
const message = document.getElementById("message");

loadBooks();

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const book = {
        book_id: document.getElementById("book_id").value,
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        year: document.getElementById("year").value
    };

    const response = await fetch("/api/books", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
    });

    const result = await response.json();
    message.textContent = result.message;

    if (response.ok) {
        form.reset();
        loadBooks();
    }
});

async function loadBooks() {
    const response = await fetch("/api/books");
    const books = await response.json();

    bookList.innerHTML = books.map((book) => `
        <tr>
            <td>${book.book_id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.year}</td>
        </tr>
    `).join("");
}
