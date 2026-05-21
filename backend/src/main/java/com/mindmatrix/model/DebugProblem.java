package com.mindmatrix.model;

import jakarta.persistence.*;

/**
 * DebugProblem entity — stores buggy code snippets for students to fix.
 * Each problem is language-specific (java, python, c).
 */
@Entity
@Table(name = "debug_problems")
public class DebugProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String language;  // "java", "python", "c"

    @Column(nullable = false)
    private String difficulty;  // "Easy", "Medium", "Hard"

    @Column(nullable = false, columnDefinition = "TEXT")
    private String buggyCode;  // The buggy code

    @Column(nullable = false, columnDefinition = "TEXT")
    private String correctCode;  // The fixed code

    @Column(nullable = false, length = 2000)
    private String hint;  // Hint to help user find the bug

    @Column(nullable = false, length = 2000)
    private String explanation;  // Why it was wrong

    // --- Constructors ---
    public DebugProblem() {}

    public DebugProblem(String title, String language, String difficulty,
                        String buggyCode, String correctCode, 
                        String hint, String explanation) {
        this.title = title;
        this.language = language;
        this.difficulty = difficulty;
        this.buggyCode = buggyCode;
        this.correctCode = correctCode;
        this.hint = hint;
        this.explanation = explanation;
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getBuggyCode() { return buggyCode; }
    public void setBuggyCode(String buggyCode) { this.buggyCode = buggyCode; }

    public String getCorrectCode() { return correctCode; }
    public void setCorrectCode(String correctCode) { this.correctCode = correctCode; }

    public String getHint() { return hint; }
    public void setHint(String hint) { this.hint = hint; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}
