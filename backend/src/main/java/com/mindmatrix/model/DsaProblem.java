package com.mindmatrix.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * DsaProblem entity — stores Data Structures & Algorithms practice problems.
 * Includes starter code and solutions for Java, Python, and C.
 * Test cases are stored as a JSON string.
 */
@Entity
@Table(name = "dsa_problems")
public class DsaProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String difficulty;  // "Easy", "Medium", "Hard"

    @Column(nullable = false)
    private String topic;  // "String", "Array", "Stack", "Database"

    @Column(columnDefinition = "TEXT")
    private String constraints;

    @Column(columnDefinition = "TEXT")
    private String examples;

    @Column(nullable = false, length = 1000)
    private String expectedOutput;

    @Column(columnDefinition = "TEXT")
    private String javaStarter;

    @Column(columnDefinition = "TEXT")
    private String javaSolution;

    @Column(columnDefinition = "TEXT")
    private String pythonStarter;

    @Column(columnDefinition = "TEXT")
    private String pythonSolution;

    @JsonProperty("cStarter")
    @Column(columnDefinition = "TEXT")
    private String cStarter;

    @JsonProperty("cSolution")
    @Column(columnDefinition = "TEXT")
    private String cSolution;

    @Column(columnDefinition = "TEXT")
    private String testCases;  // JSON array string: [{"input":"...","expected":"..."},...]

    // --- Constructors ---
    public DsaProblem() {
        this.topic = "Array";
    }

    public DsaProblem(String title, String description, String difficulty, String topic,
                      String constraints, String examples, String expectedOutput,
                      String javaStarter, String javaSolution,
                      String pythonStarter, String pythonSolution,
                      String cStarter, String cSolution,
                      String testCases) {
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.topic = topic;
        this.constraints = constraints;
        this.examples = examples;
        this.expectedOutput = expectedOutput;
        this.javaStarter = javaStarter;
        this.javaSolution = javaSolution;
        this.pythonStarter = pythonStarter;
        this.pythonSolution = pythonSolution;
        this.cStarter = cStarter;
        this.cSolution = cSolution;
        this.testCases = testCases;
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }

    public String getConstraints() { return constraints; }
    public void setConstraints(String constraints) { this.constraints = constraints; }

    public String getExamples() { return examples; }
    public void setExamples(String examples) { this.examples = examples; }

    public String getExpectedOutput() { return expectedOutput; }
    public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }

    public String getJavaStarter() { return javaStarter; }
    public void setJavaStarter(String javaStarter) { this.javaStarter = javaStarter; }

    public String getJavaSolution() { return javaSolution; }
    public void setJavaSolution(String javaSolution) { this.javaSolution = javaSolution; }

    public String getPythonStarter() { return pythonStarter; }
    public void setPythonStarter(String pythonStarter) { this.pythonStarter = pythonStarter; }

    public String getPythonSolution() { return pythonSolution; }
    public void setPythonSolution(String pythonSolution) { this.pythonSolution = pythonSolution; }

    public String getCStarter() { return cStarter; }
    public void setCStarter(String cStarter) { this.cStarter = cStarter; }

    public String getCSolution() { return cSolution; }
    public void setCSolution(String cSolution) { this.cSolution = cSolution; }

    public String getTestCases() { return testCases; }
    public void setTestCases(String testCases) { this.testCases = testCases; }
}
