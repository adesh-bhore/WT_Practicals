# How to Run the Project

This project has a React frontend and a PHP/MySQL backend.

## Requirements

- Node.js and npm
- PHP
- MySQL or XAMPP/WAMP

## 1. Set Up the Database

Import `student_db.sql` into MySQL.

Using phpMyAdmin:

1. Open phpMyAdmin.
2. Go to the Import tab.
3. Select `student_db.sql`.
4. Click Import.

Using XAMPP MySQL command line on Windows:

```powershell
& "C:\xampp\mysql\bin\mysql.exe" -u root -proot --execute="SOURCE D:/6th Sem/WT/WT Exam/7_lab/student_db.sql"
```

The SQL file creates:

- Database: `student_db`
- Table: `results`
- Sample student result records

## 2. Check Backend Database Credentials

Open:

```text
backend1/fetch.php
```

The project currently uses:

```php
$conn = new mysqli("localhost", "root", "root", "student_db");
```

If your MySQL root password is empty, change it to:

```php
$conn = new mysqli("localhost", "root", "", "student_db");
```

## 3. Run the PHP Backend

From the project root, if PHP is already added to PATH:

```powershell
cd backend1
php -S localhost:8000
```

With XAMPP on Windows:

```powershell
cd backend1
& "C:\xampp\php\php.exe" -S localhost:8000
```

Then open:

```text
http://localhost:8000/fetch.php
```

If PHP is not recognized, install PHP or add PHP/XAMPP to your system PATH.

For XAMPP on Windows, PHP is usually located at:

```text
C:\xampp\php
```

## 4. Run the React Frontend

Open a new terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:3000
```

## Notes

- The React frontend currently displays hardcoded student data.
- The PHP backend returns database records from `student_db.results`.
- If port `3000` is busy, Vite may ask to use another port.
- If port `8000` is busy, run PHP on another port:

```powershell
php -S localhost:8001
```
