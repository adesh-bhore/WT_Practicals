package com.example.securelogin.security;

import com.example.securelogin.service.UserService;
import jakarta.servlet.http.*;
import jakarta.servlet.ServletException;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import java.io.IOException;

@Component
public class LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {
    private final UserService svc;
    public LoginSuccessHandler(UserService svc) { this.svc = svc; setDefaultTargetUrl("/ok"); }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest r, HttpServletResponse res, Authentication a) throws IOException, ServletException {
        svc.resetAttempts(a.getName());
        super.onAuthenticationSuccess(r, res, a);
    }
}
