package com.example.securelogin.config;

import com.example.securelogin.security.*;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean BCryptPasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean SecurityFilterChain filterChain(HttpSecurity http, LoginSuccessHandler s, LoginFailureHandler f) throws Exception {
        return http.csrf(c->c.disable()).authorizeHttpRequests(a -> a.requestMatchers("/register", "/login").permitAll().anyRequest().authenticated())
                .formLogin(form -> form.loginPage("/login").successHandler(s).failureHandler(f).permitAll()).build();
    }
}
