package com.example.securelogin.service;

import com.example.securelogin.entity.User;
import com.example.securelogin.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository repo;

    public UserService(UserRepository repo) { this.repo = repo; }

    public boolean processFailedLogin(String username) {
        User u = repo.findByUsername(username);
        if (u != null) {
            if (u.isAccountNonLocked()) {
                u.setFailedAttempts(u.getFailedAttempts() + 1);
                if (u.getFailedAttempts() >= 3) {
                    u.setAccountNonLocked(false);
                    u.setLockTime(System.currentTimeMillis());
                }
                repo.save(u);
            }
            return !u.isAccountNonLocked();
        }
        return false;
    }

    public void resetAttempts(String username) {
        User u = repo.findByUsername(username);
        if (u != null) {
            u.setFailedAttempts(0);
            repo.save(u);
        }
    }

    public void unlockIfTimePassed(User u) {
        if (!u.isAccountNonLocked() && (System.currentTimeMillis() - u.getLockTime() > 60000)) {
            u.setAccountNonLocked(true);
            u.setLockTime(0);
            u.setFailedAttempts(0);
            repo.save(u);
        }
    }
}
