package com.example.securelogin.security;

import com.example.securelogin.entity.User;
import com.example.securelogin.repository.UserRepository;
import com.example.securelogin.service.UserService;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository repo;
    private final UserService svc;

    public CustomUserDetailsService(UserRepository repo, UserService svc) { this.repo = repo; this.svc = svc; }

    @Override
    public UserDetails loadUserByUsername(String u) throws UsernameNotFoundException {
        User user = repo.findByUsername(u);
        if (user == null) throw new UsernameNotFoundException(u);
        svc.unlockIfTimePassed(user);
        return org.springframework.security.core.userdetails.User.withUsername(user.getUsername())
                .password(user.getPassword()).accountLocked(!user.isAccountNonLocked())
                .authorities("USER").build();
    }
}
