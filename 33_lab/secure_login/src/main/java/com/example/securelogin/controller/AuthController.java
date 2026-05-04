package com.example.securelogin.controller;

import com.example.securelogin.entity.User;
import com.example.securelogin.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
public class AuthController {
    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder;

    public AuthController(UserRepository r, BCryptPasswordEncoder e) { this.repo = r; this.encoder = e; }

    @GetMapping("/login") public String login() { return "login"; }
    @GetMapping("/register") public String register() { return "register"; }
    @GetMapping("/ok") public String ok() { return "ok"; }

    @PostMapping("/register") public String reg(@RequestParam String u, @RequestParam String p) {
        User user = new User(); user.setUsername(u); user.setPassword(encoder.encode(p));
        repo.save(user); return "redirect:/login";
    }
}
