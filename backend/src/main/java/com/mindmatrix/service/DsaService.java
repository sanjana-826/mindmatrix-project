package com.mindmatrix.service;

import com.mindmatrix.model.DsaProblem;
import com.mindmatrix.repository.DsaProblemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

/**
 * DsaService — handles DSA problem retrieval with topic/difficulty filtering.
 */
@Service
public class DsaService {

    @Autowired
    private DsaProblemRepository dsaProblemRepository;

    /**
     * Get all DSA problems.
     */
    public List<DsaProblem> getAllProblems() {
        return dsaProblemRepository.findAll();
    }

    /**
     * Get DSA problems filtered by topic.
     */
    public List<DsaProblem> getByTopic(String topic) {
        return dsaProblemRepository.findByTopic(topic);
    }

    /**
     * Get DSA problems filtered by difficulty.
     */
    public List<DsaProblem> getByDifficulty(String difficulty) {
        return dsaProblemRepository.findByDifficulty(difficulty);
    }

    /**
     * Get DSA problems filtered by topic and difficulty.
     */
    public List<DsaProblem> getByTopicAndDifficulty(String topic, String difficulty) {
        return dsaProblemRepository.findByTopicAndDifficulty(topic, difficulty);
    }

    /**
     * Get a specific DSA problem by ID.
     */
    public Optional<DsaProblem> getProblem(Long id) {
        return dsaProblemRepository.findById(id);
    }

    /**
     * Evaluate user's output against expected output.
     * This is a mock evaluation — compares strings after trimming whitespace.
     */
    public Map<String, Object> evaluate(Long problemId, String userOutput) {
        Map<String, Object> result = new HashMap<>();

        Optional<DsaProblem> problemOpt = dsaProblemRepository.findById(problemId);
        if (problemOpt.isEmpty()) {
            result.put("success", false);
            result.put("message", "Problem not found");
            return result;
        }

        DsaProblem problem = problemOpt.get();
        String expected = problem.getExpectedOutput().trim();
        String actual = userOutput != null ? userOutput.trim() : "";

        boolean passed = expected.equals(actual);

        result.put("success", true);
        result.put("passed", passed);
        result.put("expectedOutput", expected);
        result.put("userOutput", actual);
        result.put("message", passed 
            ? "✅ All test cases passed! Great job!" 
            : "❌ Output doesn't match. Expected: \"" + expected + "\" but got: \"" + actual + "\"");
        return result;
    }
}
