package com.mindmatrix.controller;

import com.mindmatrix.model.DsaProblem;
import com.mindmatrix.repository.DsaProblemRepository;
import com.mindmatrix.service.DsaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * DsaController — REST endpoints for DSA problems.
 * 
 * GET    /api/dsa/problems              — Get all (optional ?topic=String&difficulty=Easy)
 * GET    /api/dsa/problems/{id}         — Get a specific problem
 * GET    /api/dsa/problems/count        — Get total count
 * POST   /api/dsa/evaluate              — Evaluate user output
 * POST   /api/dsa/problems              — Create a problem (admin)
 * PUT    /api/dsa/problems/{id}         — Update a problem (admin)
 * DELETE /api/dsa/problems/{id}         — Delete a problem (admin)
 */
@RestController
@RequestMapping("/api/dsa")
public class DsaController {

    @Autowired
    private DsaService dsaService;

    @Autowired
    private DsaProblemRepository dsaProblemRepository;

    /**
     * Get DSA problems, optionally filtered by topic and/or difficulty.
     * Example: GET /api/dsa/problems?topic=String&difficulty=Easy
     */
    @GetMapping("/problems")
    public ResponseEntity<List<DsaProblem>> getProblems(
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) String difficulty) {
        if (topic != null && !topic.isEmpty() && difficulty != null && !difficulty.isEmpty()) {
            return ResponseEntity.ok(dsaService.getByTopicAndDifficulty(topic, difficulty));
        }
        if (topic != null && !topic.isEmpty()) {
            return ResponseEntity.ok(dsaService.getByTopic(topic));
        }
        if (difficulty != null && !difficulty.isEmpty()) {
            return ResponseEntity.ok(dsaService.getByDifficulty(difficulty));
        }
        return ResponseEntity.ok(dsaService.getAllProblems());
    }

    /**
     * Get total DSA problem count.
     */
    @GetMapping("/problems/count")
    public ResponseEntity<Map<String, Long>> getCount() {
        return ResponseEntity.ok(Map.of("count", dsaProblemRepository.count()));
    }

    /**
     * Get a specific DSA problem by ID.
     */
    @GetMapping("/problems/{id}")
    public ResponseEntity<?> getProblem(@PathVariable Long id) {
        Optional<DsaProblem> problem = dsaService.getProblem(id);
        if (problem.isPresent()) {
            return ResponseEntity.ok(problem.get());
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Evaluate user's output against expected output.
     * Request body: { "problemId": 1, "userOutput": "..." }
     */
    @PostMapping("/evaluate")
    public ResponseEntity<Map<String, Object>> evaluate(@RequestBody Map<String, Object> body) {
        Long problemId = Long.valueOf(body.get("problemId").toString());
        String userOutput = body.get("userOutput").toString();

        Map<String, Object> result = dsaService.evaluate(problemId, userOutput);
        return ResponseEntity.ok(result);
    }

    /**
     * Create a new DSA problem (admin).
     */
    @PostMapping("/problems")
    public ResponseEntity<DsaProblem> createProblem(@RequestBody DsaProblem problem) {
        DsaProblem saved = dsaProblemRepository.save(problem);
        return ResponseEntity.ok(saved);
    }

    /**
     * Update an existing DSA problem (admin).
     */
    @PutMapping("/problems/{id}")
    public ResponseEntity<?> updateProblem(@PathVariable Long id, @RequestBody DsaProblem updated) {
        Optional<DsaProblem> existing = dsaProblemRepository.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        DsaProblem p = existing.get();
        p.setTitle(updated.getTitle());
        p.setDescription(updated.getDescription());
        p.setDifficulty(updated.getDifficulty());
        p.setTopic(updated.getTopic());
        p.setConstraints(updated.getConstraints());
        p.setExamples(updated.getExamples());
        p.setExpectedOutput(updated.getExpectedOutput());
        p.setJavaStarter(updated.getJavaStarter());
        p.setJavaSolution(updated.getJavaSolution());
        p.setPythonStarter(updated.getPythonStarter());
        p.setPythonSolution(updated.getPythonSolution());
        p.setCStarter(updated.getCStarter());
        p.setCSolution(updated.getCSolution());
        p.setTestCases(updated.getTestCases());
        dsaProblemRepository.save(p);
        return ResponseEntity.ok(p);
    }

    /**
     * Delete a DSA problem (admin).
     */
    @DeleteMapping("/problems/{id}")
    public ResponseEntity<?> deleteProblem(@PathVariable Long id) {
        if (!dsaProblemRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        dsaProblemRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Deleted successfully"));
    }
}
