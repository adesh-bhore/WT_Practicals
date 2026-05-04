package com.example.securelogin.security;

import com.example.securelogin.service.UserService;
import jakarta.servlet.http.*;
import jakarta.servlet.ServletException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationFailureHandler;
import org.springframework.stereotype.Component;
import java.io.IOException;

@Component
public class LoginFailureHandler extends SimpleUrlAuthenticationFailureHandler {
    private final UserService svc;
    public LoginFailureHandler(UserService svc) { this.svc = svc; }

    @Override
    public void onAuthenticationFailure(HttpServletRequest r, HttpServletResponse res, AuthenticationException e) throws IOException, ServletException {
        boolean locked = svc.processFailedLogin(r.getParameter("username"));
        if (locked || e instanceof org.springframework.security.authentication.LockedException) {
            res.sendRedirect("/login?locked");
        } else {
            res.sendRedirect("/login?error");
        }
    }
}
