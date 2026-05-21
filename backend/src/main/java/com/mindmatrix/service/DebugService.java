package com.mindmatrix.service;

import com.mindmatrix.model.DebugProblem;
import com.mindmatrix.repository.DebugProblemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * DebugService — handles debug problem retrieval with language/difficulty filtering.
 */
@Service
public class DebugService {

    @Autowired
    private DebugProblemRepository debugProblemRepository;

    /**
     * Get all debug problems.
     */
    public List<DebugProblem> getAllProblems() {
        return debugProblemRepository.findAll();
    }

    /**
     * Get debug problems filtered by language.
     */
    public List<DebugProblem> getByLanguage(String language) {
        return debugProblemRepository.findByLanguage(language);
    }

    /**
     * Get debug problems filtered by difficulty.
     */
    public List<DebugProblem> getByDifficulty(String difficulty) {
        return debugProblemRepository.findByDifficulty(difficulty);
    }

    /**
     * Get debug problems filtered by language and difficulty.
     */
    public List<DebugProblem> getByLanguageAndDifficulty(String language, String difficulty) {
        return debugProblemRepository.findByLanguageAndDifficulty(language, difficulty);
    }

    /**
     * Get a specific debug problem by ID.
     */
    public Optional<DebugProblem> getProblem(Long id) {
        return debugProblemRepository.findById(id);
    }
}
