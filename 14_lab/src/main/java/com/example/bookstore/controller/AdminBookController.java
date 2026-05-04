package com.example.bookstore.controller;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import com.example.bookstore.model.Book;
import com.example.bookstore.repository.BookRepository;

@Controller
public class AdminBookController {

    private final BookRepository bookRepository;

    public AdminBookController(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @GetMapping("/admin/books")
    public String adminBooks(HttpSession session, Model model) {
        if (!isAdmin(session)) {
            return "redirect:/login";
        }
        model.addAttribute("books", bookRepository.findAll());
        model.addAttribute("book", new Book());
        return "admin-books";
    }

    @PostMapping("/admin/books/save")
    public String saveBook(@Valid @ModelAttribute("book") Book book, BindingResult result, HttpSession session,
            Model model) {
        if (!isAdmin(session)) {
            return "redirect:/login";
        }
        if (result.hasErrors()) {
            model.addAttribute("books", bookRepository.findAll());
            return "admin-books";
        }
        bookRepository.save(book);
        return "redirect:/admin/books";
    }

    @GetMapping("/admin/books/edit/{id}")
    public String editBook(@PathVariable Long id, HttpSession session, Model model) {
        if (!isAdmin(session)) {
            return "redirect:/login";
        }
        Book book = bookRepository.findById(id).orElse(new Book());
        model.addAttribute("book", book);
        model.addAttribute("books", bookRepository.findAll());
        return "admin-books";
    }

    @GetMapping("/admin/books/delete/{id}")
    public String deleteBook(@PathVariable Long id, HttpSession session) {
        if (!isAdmin(session)) {
            return "redirect:/login";
        }
        bookRepository.deleteById(id);
        return "redirect:/admin/books";
    }

    private boolean isAdmin(HttpSession session) {
        return "ADMIN".equals(session.getAttribute("loggedInRole"));
    }
}
