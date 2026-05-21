package com.mindmatrix.service;

import com.mindmatrix.model.User;
import com.mindmatrix.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * AuthService — handles user registration and login.
 * Uses SHA-256 hashing for passwords (simple but effective for a demo).
 */
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    /**
     * Register a new user.
     * Returns a map with user info on success, or error message on failure.
     */
    public Map<String, Object> register(String email, String password, String displayName) {
        Map<String, Object> response = new HashMap<>();

        // Check if email already exists
        if (userRepository.existsByEmail(email)) {
            response.put("success", false);
            response.put("message", "Email already registered");
            return response;
        }

        // Validate inputs
        if (email == null || email.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Email is required");
            return response;
        }
        if (password == null || password.length() < 6) {
            response.put("success", false);
            response.put("message", "Password must be at least 6 characters");
            return response;
        }
        if (displayName == null || displayName.trim().isEmpty()) {
            displayName = email.split("@")[0]; // Use email prefix as default name
        }

        // Hash password and save user
        String hashedPassword = hashPassword(password);
        User user = new User(email.trim().toLowerCase(), hashedPassword, displayName.trim());
        user = userRepository.save(user);

        response.put("success", true);
        response.put("message", "Registration successful");
        response.put("userId", user.getId());
        response.put("email", user.getEmail());
        response.put("displayName", user.getDisplayName());
        response.put("role", user.getRole());
        return response;
    }

    /**
     * Login an existing user.
     * Returns user info on success, or error message on failure.
     */
    public Map<String, Object> login(String email, String password) {
        Map<String, Object> response = new HashMap<>();

        if (email == null || password == null) {
            response.put("success", false);
            response.put("message", "Email and password are required");
            return response;
        }

        Optional<User> userOpt = userRepository.findByEmail(email.trim().toLowerCase());

        if (userOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "User not found. Please register first.");
            return response;
        }

        User user = userOpt.get();
        String hashedPassword = hashPassword(password);

        if (!user.getPassword().equals(hashedPassword)) {
            response.put("success", false);
            response.put("message", "Incorrect password");
            return response;
        }

        response.put("success", true);
        response.put("message", "Login successful");
        response.put("userId", user.getId());
        response.put("email", user.getEmail());
        response.put("displayName", user.getDisplayName());
        response.put("role", user.getRole());
        return response;
    }

    /**
     * Hash a password using SHA-256.
     */
    public String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1)
                    hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 not available", e);
        }
    }
}
