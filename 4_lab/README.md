# Session Management System

A complete PHP-based session management system with user registration, login, and cookie-based session handling.

## Features

✅ **User Registration**
- HTML form with Name, Email, Password fields
- Email format validation (client-side and server-side)
- Secure password hashing using PHP's `password_hash()`
- POST method for secure data transmission

✅ **User Login**
- Email and password authentication
- Session creation on successful login
- Cookie-based session persistence
- Secure password verification

✅ **Session Management**
- Server-side session storage using PHP `$_SESSION`
- Client-side cookies for username, email, and session ID
- Session validation on protected pages
- Automatic session timeout handling

✅ **GET vs POST Demonstration**
- GET method demo showing URL parameters
- POST method for sensitive data (registration/login)
- Visual comparison of both methods

✅ **Security Features**
- Password hashing with bcrypt
- SQL injection prevention using PDO prepared statements
- XSS protection with `htmlspecialchars()`
- Session hijacking prevention
- Secure cookie handling

## File Structure

```
├── index.html          # Main page with registration and login forms
├── register.php        # Registration processing (POST)
├── login.php          # Login processing (POST)
├── dashboard.php      # Protected dashboard showing session info
├── logout.php         # Session destruction and cookie cleanup
├── process_get.php    # GET method demonstration
├── styles.css         # UI styling matching your design
├── script.js          # Client-side validation
├── database.sql       # Database schema
└── README.md          # This file
```

## Installation

### 1. Database Setup

```bash
# Import the database schema
mysql -u root -p < database.sql
```

Or manually create the database:
- Open phpMyAdmin or MySQL client
- Run the SQL commands from `database.sql`

### 2. Configure Database Connection

Update the database credentials in these files:
- `register.php`
- `login.php`

```php
$host = 'localhost';
$dbname = 'session_management';
$username = 'root';
$password = 'your_password';
```

### 3. Start PHP Server

```bash
# Navigate to project directory
cd /path/to/project

# Start PHP built-in server
php -S localhost:8000
```

### 4. Access the Application

Open your browser and visit:
```
http://localhost:8000/index.html
```

## Usage

### Registration
1. Fill in Name, Email, and Password
2. Email validation happens in real-time
3. Click "Register" button
4. On success, automatically logged in and redirected to dashboard

### Login
1. Enter registered Email and Password
2. Click "Login" button
3. On success, redirected to dashboard with active session

### Dashboard
- View session information (user data, session ID, login time)
- View cookie information stored in browser
- Logout to clear session and cookies

### GET Method Demo
1. Fill in Name and Email
2. Click "Submit via GET"
3. See data displayed in URL and processed page

## Session & Cookie Details

### Session Variables Stored:
- `$_SESSION['user_id']` - User database ID
- `$_SESSION['user_name']` - User's name
- `$_SESSION['user_email']` - User's email
- `$_SESSION['logged_in']` - Login status (true/false)
- `$_SESSION['login_time']` - Timestamp of login

### Cookies Created:
- `username` - User's name (30 days expiry)
- `user_email` - User's email (30 days expiry)
- `session_id` - PHP session ID (30 days expiry)

## Email Validation

### Client-Side (JavaScript):
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

### Server-Side (PHP):
```php
filter_var($email, FILTER_VALIDATE_EMAIL);
```

## Security Best Practices Implemented

1. **Password Security**
   - Passwords hashed using `password_hash()` with bcrypt
   - Never stored in plain text

2. **SQL Injection Prevention**
   - PDO prepared statements for all database queries
   - Parameter binding instead of string concatenation

3. **XSS Protection**
   - All user input sanitized with `htmlspecialchars()`
   - Output encoding for display

4. **Session Security**
   - Session regeneration on login
   - Session validation on protected pages
   - Secure cookie flags can be added

5. **CSRF Protection**
   - Can be enhanced with CSRF tokens (not implemented in basic version)

## GET vs POST Methods

### GET Method
- ✅ Data visible in URL
- ✅ Can be bookmarked
- ✅ Suitable for searches/filters
- ❌ Not secure for sensitive data
- ❌ Limited data size

### POST Method
- ✅ Data hidden in request body
- ✅ Secure for sensitive information
- ✅ No size limitations
- ✅ Used for registration/login
- ❌ Cannot be bookmarked

## Testing

### Test Registration:
1. Go to index.html
2. Fill registration form with:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
3. Submit and verify redirect to dashboard

### Test Login:
1. Use registered credentials
2. Verify session creation
3. Check cookies in browser DevTools

### Test Email Validation:
1. Try invalid emails: "test", "test@", "@example.com"
2. Verify error messages appear
3. Try valid email: "test@example.com"

### Test Session Persistence:
1. Login successfully
2. Close browser tab
3. Reopen and check if cookies persist
4. Navigate to dashboard.php directly

### Test Logout:
1. Click logout button
2. Verify redirect to logout page
3. Check cookies are deleted
4. Try accessing dashboard.php (should redirect to index)

## Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Opera: ✅ Fully supported

## Requirements

- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web server (Apache/Nginx) or PHP built-in server
- Modern web browser with JavaScript enabled

## Troubleshooting

### "Database connection failed"
- Check MySQL is running
- Verify database credentials
- Ensure database exists

### "Session not working"
- Check PHP session configuration
- Verify cookies are enabled in browser
- Check file permissions for session storage

### "Email validation not working"
- Ensure JavaScript is enabled
- Check browser console for errors
- Verify script.js is loaded

## Future Enhancements

- [ ] Remember me functionality
- [ ] Password reset via email
- [ ] Two-factor authentication
- [ ] Session timeout warnings
- [ ] Activity logging
- [ ] CSRF token implementation
- [ ] Rate limiting for login attempts
- [ ] Email verification on registration

## License

This project is open source and available for educational purposes.

## Author

Created as a demonstration of PHP session management, form processing, and cookie handling.
