package com.example.bookstore.controller;

import jakarta.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.bookstore.repository.BookRepository;

@Controller
public class PageController {

    private final BookRepository bookRepository;

    public PageController(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @GetMapping({"/", "/home"})
    public String home() {
        return "index";
    }

    @GetMapping("/catalog")
    public String catalog(Model model, HttpSession session) {
        if (session.getAttribute("loggedInUser") == null) {
            return "redirect:/login";
        }
        model.addAttribute("books", bookRepository.findAll());
        model.addAttribute("isAdmin", isAdmin(session));
        return "catalog";
    }

    private boolean isAdmin(HttpSession session) {
        return "ADMIN".equals(session.getAttribute("loggedInRole"));
    }
}
