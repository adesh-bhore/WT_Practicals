# 🔐 Minimal Secure Password App

Super simple Spring Boot app with BCrypt password encryption - easy to remember!

## 📁 Project Structure (Only 6 Java Files!)

```
src/main/java/com/example/securepassword/
├── SecurePasswordApplication.java    # Main class
├── SecurityConfig.java               # BCrypt config
├── User.java                         # Entity
├── UserRepository.java               # JPA
├── UserService.java                  # Service + UserDetailsService
└── MainController.java               # Controller

src/main/resources/templates/
├── index.html                        # Login + Register
└── dashboard.html                    # Dashboard
```

## 🚀 Run

```bash
mvn spring-boot:run
```

Open: `http://localhost:9090`

## 🔑 Key Code Snippets

### 1. BCrypt Configuration (SecurityConfig.java)
```java
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}
```

### 2. Encrypt Password (UserService.java)
```java
public void register(String username, String password) {
    user.setPassword(encoder.encode(password));  // Encrypt!
    repo.save(user);
}
```

### 3. Authenticate (UserService.java)
```java
@Override
public UserDetails loadUserByUsername(String username) {
    User user = repo.findByUsername(username).orElseThrow();
    return User.withUsername(user.getUsername())
               .password(user.getPassword())  // BCrypt hash
               .roles("USER").build();
}
```

## ✅ All Features Working

1. ✅ BCrypt password encryption
2. ✅ Store encrypted passwords in DB
3. ✅ Authenticate with encrypted passwords
4. ✅ Password validation
5. ✅ Display authentication results

## 📝 How It Works

1. **Register**: User enters username/password → Password encrypted with BCrypt → Saved to DB
2. **Login**: User enters credentials → Spring Security compares with BCrypt hash → Success/Fail
3. **Dashboard**: Shows all users with their encrypted passwords (BCrypt hashes)

## 🎯 Remember These 3 Things

1. **BCryptPasswordEncoder** - Encrypts passwords
2. **encoder.encode(password)** - Encrypt before saving
3. **UserDetailsService** - Spring Security uses this for authentication

## 🔧 Configuration

**Port**: 9090 (in `application.properties`)
**Database**: H2 in-memory
**Security**: BCrypt with auto-salt

---

**That's it!** Super minimal, super easy to remember! 🎉
