package com.mindmatrix.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Message entity — stores chat messages for the Student Lounge.
 */
@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 2000)
    private String text;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String userEmail;

    @Column(nullable = false)
    private String displayName;

    private LocalDateTime timestamp;

    // --- Constructors ---
    public Message() {
        this.timestamp = LocalDateTime.now();
    }

    public Message(String text, Long userId, String userEmail, String displayName) {
        this.text = text;
        this.userId = userId;
        this.userEmail = userEmail;
        this.displayName = displayName;
        this.timestamp = LocalDateTime.now();
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
