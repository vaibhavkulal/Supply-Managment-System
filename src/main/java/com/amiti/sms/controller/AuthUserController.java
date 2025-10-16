package com.amiti.sms.controller;

import com.amiti.sms.entity.User;
import com.amiti.sms.repository.UserRepository;
import com.amiti.sms.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3333") // allow Stencil dev server
public class AuthUserController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private UserService userService;

    // ================= LOGIN =================
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> req) {
        String username = req.get("username");
        String password = req.get("password");

        Map<String, String> res = new HashMap<>();

        if (username == null || password == null) {
            res.put("error", "Username and password are required");
            return res;
        }

        User user = userRepo.findByUsername(username).orElse(null);

        if (user != null && password.equals(user.getPassword())) { // null-safe
            res.put("username", user.getUsername());
            res.put("role", user.getRole());
            res.put("token", user.getUsername()); // simple demo token
        } else {
            res.put("error", "Invalid credentials");
        }

        return res;
    }

    // ================= CREATE MANAGER =================
    @PostMapping("/create-manager")
    public ResponseEntity<User> createManager(@RequestBody User user) {
        user.setRole("MANAGER");
        User savedUser = userRepo.save(user);
        return ResponseEntity.ok(savedUser);
    }

    // ================= CREATE USER =================
    @PostMapping("/create-user")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User savedUser = userService.saveUser(user);
        return ResponseEntity.ok(savedUser);
    }

    // ================= GET ALL USERS =================
    @GetMapping("/all-users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // ================= UPDATE MANAGER =================
    @PutMapping("/update-manager/{id}")
    public ResponseEntity<?> updateManager(@PathVariable Long id, @RequestBody User user) {
        Optional<User> optionalUser = userRepo.findById(id);
        if (!optionalUser.isPresent()) return ResponseEntity.badRequest().body(new ErrorResponse("User not found"));

        User existing = optionalUser.get();
        existing.setUsername(user.getUsername());
        existing.setEmail(user.getEmail());
        existing.setRole(user.getRole());
        existing.setContact(user.getContact());
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            existing.setPassword(user.getPassword());
        }

        return ResponseEntity.ok(userRepo.save(existing));
    }

    // ================= UPDATE USER =================
    @PutMapping("/update-user/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        user.setId(id); // ensure correct ID
        User updatedUser = userService.saveUser(user);
        return ResponseEntity.ok(updatedUser);
    }
    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateUserUnified(@PathVariable Long id, @RequestBody User user) {
        Optional<User> existingOpt = userRepo.findById(id);
        if (!existingOpt.isPresent()) return ResponseEntity.notFound().build();

        User existing = existingOpt.get();
        existing.setUsername(user.getUsername());
        existing.setEmail(user.getEmail());
        existing.setContact(user.getContact());
        existing.setRole(user.getRole());
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            existing.setPassword(user.getPassword());
        }

        return ResponseEntity.ok(userRepo.save(existing));
    }


    // ================= DELETE USER =================
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        Optional<User> optionalUser = userRepo.findById(id);
        if (!optionalUser.isPresent()) return ResponseEntity.badRequest().body(new ErrorResponse("User not found"));

        userRepo.deleteById(id);
        return ResponseEntity.ok(new SuccessResponse("User deleted successfully"));
    }

    // ================= CURRENT USER =================
    @GetMapping("/me")
    public ResponseEntity<?> getLoggedInUser(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body(new ErrorResponse("Invalid token"));
        }

        String token = authHeader.substring(7);
        Optional<User> userOpt = userRepo.findByUsername(token);

        if (!userOpt.isPresent()) {
            return ResponseEntity.badRequest().body(new ErrorResponse("User not found"));
        }

        return ResponseEntity.ok(userOpt.get());
    }

    // ================= RESPONSE CLASSES =================
    static class ErrorResponse {
        public String error;
        public ErrorResponse(String error) { this.error = error; }
    }

    static class SuccessResponse {
        public String message;
        public SuccessResponse(String message) { this.message = message; }
    }
}
