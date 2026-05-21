package com.mindmatrix.controller;

import com.mindmatrix.model.DebugProblem;
import com.mindmatrix.model.DebugProgress;
import com.mindmatrix.repository.DebugProblemRepository;
import com.mindmatrix.repository.DebugProgressRepository;
import com.mindmatrix.service.DebugService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * DebugController — REST endpoints for debug problems and progress.
 * 
 * GET    /api/debug/problems               — Get all (optional ?language=java&difficulty=Easy)
 * GET    /api/debug/problems/{id}          — Get a specific problem
 * GET    /api/debug/problems/count         — Get total count
 * GET    /api/debug/progress/{userId}      — Get solved question IDs for a user
 * POST   /api/debug/progress               — Save a solved question
 * POST   /api/debug/problems               — Create a problem (admin)
 * PUT    /api/debug/problems/{id}          — Update a problem (admin)
 * DELETE /api/debug/problems/{id}          — Delete a problem (admin)
 */
@RestController
@RequestMapping("/api/debug")
public class DebugController {

    @Autowired
    private DebugService debugService;

    @Autowired
    private DebugProblemRepository debugProblemRepository;

    @Autowired
    private DebugProgressRepository progressRepository;

    /**
     * Get debug problems, optionally filtered by language and/or difficulty.
     * Example: GET /api/debug/problems?language=java&difficulty=Easy
     */
    @GetMapping("/problems")
    public ResponseEntity<List<DebugProblem>> getProblems(
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String difficulty) {
        if (language != null && !language.isEmpty() && difficulty != null && !difficulty.isEmpty()) {
            return ResponseEntity.ok(debugService.getByLanguageAndDifficulty(language, difficulty));
        }
        if (language != null && !language.isEmpty()) {
            return ResponseEntity.ok(debugService.getByLanguage(language));
        }
        if (difficulty != null && !difficulty.isEmpty()) {
            return ResponseEntity.ok(debugService.getByDifficulty(difficulty));
        }
        return ResponseEntity.ok(debugService.getAllProblems());
    }

    /**
     * Get total debug problem count.
     */
    @GetMapping("/problems/count")
    public ResponseEntity<Map<String, Long>> getCount() {
        return ResponseEntity.ok(Map.of("count", debugProblemRepository.count()));
    }

    /**
     * Get a specific debug problem by ID.
     */
    @GetMapping("/problems/{id}")
    public ResponseEntity<?> getProblem(@PathVariable Long id) {
        Optional<DebugProblem> problem = debugService.getProblem(id);
        if (problem.isPresent()) {
            return ResponseEntity.ok(problem.get());
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Get solved question IDs for a user.
     */
    @GetMapping("/progress/{userId}")
    public ResponseEntity<List<String>> getUserProgress(@PathVariable Long userId) {
        List<DebugProgress> progressList = progressRepository.findByUserId(userId);
        List<String> solvedQuestionIds = progressList.stream()
                .map(DebugProgress::getQuestionId)
                .collect(Collectors.toList());
        return ResponseEntity.ok(solvedQuestionIds);
    }

    /**
     * Save a solved question for a user.
     */
    @PostMapping("/progress")
    public ResponseEntity<?> saveProgress(@RequestBody DebugProgress progress) {
        if (progress.getUserId() == null || progress.getLanguage() == null || progress.getQuestionId() == null) {
            return ResponseEntity.badRequest().body("userId, language, and questionId are required.");
        }

        boolean exists = progressRepository.existsByUserIdAndLanguageAndQuestionId(
                progress.getUserId(), progress.getLanguage(), progress.getQuestionId());

        if (!exists) {
            progressRepository.save(progress);
        }

        return ResponseEntity.ok().build();
    }

    /**
     * Create a new debug problem (admin).
     */
    @PostMapping("/problems")
    public ResponseEntity<DebugProblem> createProblem(@RequestBody DebugProblem problem) {
        DebugProblem saved = debugProblemRepository.save(problem);
        return ResponseEntity.ok(saved);
    }

    /**
     * Update an existing debug problem (admin).
     */
    @PutMapping("/problems/{id}")
    public ResponseEntity<?> updateProblem(@PathVariable Long id, @RequestBody DebugProblem updated) {
        Optional<DebugProblem> existing = debugProblemRepository.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        DebugProblem p = existing.get();
        p.setTitle(updated.getTitle());
        p.setLanguage(updated.getLanguage());
        p.setDifficulty(updated.getDifficulty());
        p.setBuggyCode(updated.getBuggyCode());
        p.setCorrectCode(updated.getCorrectCode());
        p.setHint(updated.getHint());
        p.setExplanation(updated.getExplanation());
        debugProblemRepository.save(p);
        return ResponseEntity.ok(p);
    }

    /**
     * Delete a debug problem (admin).
     */
    @DeleteMapping("/problems/{id}")
    public ResponseEntity<?> deleteProblem(@PathVariable Long id) {
        if (!debugProblemRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        debugProblemRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Deleted successfully"));
    }
}
