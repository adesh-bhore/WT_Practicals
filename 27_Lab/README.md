# Library Book Manager

Minimal Node.js application for Program 27.

## Features

- Creates a `books` table in SQLite
- Inserts sample book records automatically
- Lets librarians add new books
- Retrieves books with a Node.js API
- Displays books in the browser

## Prerequisite

- Node.js 22 or later

## Run

```powershell
cd 27_Lab
npm start
```

## URLs

- Browser: `http://localhost:3000`
- API: `http://localhost:3000/api/books`

## Notes

- The app creates the `books` table automatically
- Sample book records are inserted automatically when the table is empty
- You can add books using the browser form or the API

## PowerShell API Test Commands

### Add a Book

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/books" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"book_id":4,"title":"DBMS","author":"Korth","year":2019}'
```

### View All Books

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/books" -Method Get
```

## Quick Demo Flow

1. Run the application.
2. Open `http://localhost:3000`.
3. Add a book using the form or the API.
4. Verify the book appears in the table.
