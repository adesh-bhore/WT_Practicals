package com.example.bookstore.controller;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;

import com.example.bookstore.model.AppUser;
import com.example.bookstore.repository.AppUserRepository;

@Controller
public class AuthController {

    private final AppUserRepository appUserRepository;

    public AuthController(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @GetMapping("/register")
    public String registerPage(Model model) {
        model.addAttribute("user", new AppUser());
        return "register";
    }

    @PostMapping("/register")
    public String registerUser(@Valid @ModelAttribute("user") AppUser user, BindingResult result, Model model) {
        if (appUserRepository.existsByEmail(user.getEmail())) {
            result.rejectValue("email", "duplicate", "Email already registered");
        }
        if (result.hasErrors()) {
            return "register";
        }
        user.setRole("USER");
        appUserRepository.save(user);
        model.addAttribute("message", "Registration successful. Please login.");
        model.addAttribute("email", user.getEmail());
        return "login";
    }

    @GetMapping("/login")
    public String loginPage() {
        return "login";
    }

    @PostMapping("/login")
    public String login(@RequestParam String email, @RequestParam String password, Model model, HttpSession session) {
        return appUserRepository.findByEmailAndPassword(email, password)
                .map(user -> {
                    session.setAttribute("loggedInUser", user.getFullName());
                    session.setAttribute("loggedInEmail", user.getEmail());
                    session.setAttribute("loggedInRole", user.getRole());
                    return "redirect:/catalog";
                })
                .orElseGet(() -> {
                    model.addAttribute("error", "Invalid email or password");
                    model.addAttribute("email", email);
                    return "login";
                });
    }

    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/home";
    }
}
