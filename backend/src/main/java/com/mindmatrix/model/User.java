package com.mindmatrix.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * User entity — stores registered users.
 * Password is stored as a simple hash (SHA-256).
 */
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;  // SHA-256 hashed

    @Column(nullable = false)
    private String displayName;

    @Column(nullable = false)
    private String role;  // "USER" or "ADMIN"

    private LocalDateTime createdAt;

    // --- Constructors ---
    public User() {
        this.createdAt = LocalDateTime.now();
        this.role = "USER";
    }

    public User(String email, String password, String displayName) {
        this.email = email;
        this.password = password;
        this.displayName = displayName;
        this.role = "USER";
        this.createdAt = LocalDateTime.now();
    }

    public User(String email, String password, String displayName, String role) {
        this.email = email;
        this.password = password;
        this.displayName = displayName;
        this.role = role;
        this.createdAt = LocalDateTime.now();
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
