package com.mindmatrix.controller;

import com.mindmatrix.model.QuizQuestion;
import com.mindmatrix.repository.QuizQuestionRepository;
import com.mindmatrix.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * QuizController — REST endpoints for quiz functionality.
 * 
 * GET    /api/quiz/questions              — Get all quiz questions (optional ?difficulty=Easy)
 * GET    /api/quiz/questions/count        — Get total count
 * POST   /api/quiz/check                  — Check an answer
 * POST   /api/quiz/questions              — Create a question (admin)
 * PUT    /api/quiz/questions/{id}         — Update a question (admin)
 * DELETE /api/quiz/questions/{id}         — Delete a question (admin)
 */
@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @Autowired
    private QuizQuestionRepository quizQuestionRepository;

    /**
     * Get quiz questions, optionally filtered by difficulty.
     * Example: GET /api/quiz/questions?difficulty=Easy
     */
    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestion>> getQuestions(
            @RequestParam(required = false) String difficulty) {
        if (difficulty != null && !difficulty.isEmpty()) {
            return ResponseEntity.ok(quizService.getByDifficulty(difficulty));
        }
        return ResponseEntity.ok(quizService.getAllQuestions());
    }

    /**
     * Get total quiz question count.
     */
    @GetMapping("/questions/count")
    public ResponseEntity<Map<String, Long>> getCount() {
        return ResponseEntity.ok(Map.of("count", quizQuestionRepository.count()));
    }

    /**
     * Check if user's answer is correct.
     * Request body: { "questionId": 1, "answer": "B" }
     */
    @PostMapping("/check")
    public ResponseEntity<Map<String, Object>> checkAnswer(@RequestBody Map<String, Object> body) {
        Long questionId = Long.valueOf(body.get("questionId").toString());
        String answer = body.get("answer").toString();

        Map<String, Object> result = quizService.checkAnswer(questionId, answer);
        return ResponseEntity.ok(result);
    }

    /**
     * Create a new quiz question (admin).
     */
    @PostMapping("/questions")
    public ResponseEntity<QuizQuestion> createQuestion(@RequestBody QuizQuestion question) {
        QuizQuestion saved = quizQuestionRepository.save(question);
        return ResponseEntity.ok(saved);
    }

    /**
     * Update an existing quiz question (admin).
     */
    @PutMapping("/questions/{id}")
    public ResponseEntity<?> updateQuestion(@PathVariable Long id, @RequestBody QuizQuestion updated) {
        Optional<QuizQuestion> existing = quizQuestionRepository.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        QuizQuestion q = existing.get();
        q.setQuestion(updated.getQuestion());
        q.setOptionA(updated.getOptionA());
        q.setOptionB(updated.getOptionB());
        q.setOptionC(updated.getOptionC());
        q.setOptionD(updated.getOptionD());
        q.setCorrectAnswer(updated.getCorrectAnswer());
        q.setDifficulty(updated.getDifficulty());
        quizQuestionRepository.save(q);
        return ResponseEntity.ok(q);
    }

    /**
     * Delete a quiz question (admin).
     */
    @DeleteMapping("/questions/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        if (!quizQuestionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        quizQuestionRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Deleted successfully"));
    }
}
