package com.mindmatrix.model;

import jakarta.persistence.*;

/**
 * DebugProgress entity — stores permanently solved debug questions for each user.
 */
@Entity
@Table(name = "debug_progress", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "language", "question_id"})
})
public class DebugProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "language", nullable = false)
    private String language;

    @Column(name = "question_id", nullable = false)
    private String questionId;

    // --- Constructors ---
    public DebugProgress() {}

    public DebugProgress(Long userId, String language, String questionId) {
        this.userId = userId;
        this.language = language;
        this.questionId = questionId;
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getQuestionId() { return questionId; }
    public void setQuestionId(String questionId) { this.questionId = questionId; }
}
