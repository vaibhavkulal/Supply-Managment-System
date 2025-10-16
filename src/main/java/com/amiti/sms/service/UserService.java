package com.amiti.sms.service;

import com.amiti.sms.entity.User;
import com.amiti.sms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Remove PasswordEncoder for testing
    // @Autowired
    // private PasswordEncoder passwordEncoder;

    public User saveUser(User user) {
        // Just save plaintext password for testing
        // user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username).orElse(null);
    }
}
