package com.mindmatrix.service;

import com.mindmatrix.model.QuizQuestion;
import com.mindmatrix.repository.QuizQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * QuizService — handles quiz question retrieval and answer checking.
 */
@Service
public class QuizService {

    @Autowired
    private QuizQuestionRepository quizQuestionRepository;

    /**
     * Get all quiz questions.
     */
    public List<QuizQuestion> getAllQuestions() {
        return quizQuestionRepository.findAll();
    }

    /**
     * Get quiz questions filtered by difficulty.
     */
    public List<QuizQuestion> getByDifficulty(String difficulty) {
        return quizQuestionRepository.findByDifficulty(difficulty);
    }

    /**
     * Get a specific question by ID.
     */
    public Optional<QuizQuestion> getQuestion(Long id) {
        return quizQuestionRepository.findById(id);
    }

    /**
     * Check if the user's answer is correct.
     * Returns result with correct answer and whether user was right.
     */
    public Map<String, Object> checkAnswer(Long questionId, String userAnswer) {
        Map<String, Object> result = new HashMap<>();

        Optional<QuizQuestion> questionOpt = quizQuestionRepository.findById(questionId);
        if (questionOpt.isEmpty()) {
            result.put("success", false);
            result.put("message", "Question not found");
            return result;
        }

        QuizQuestion question = questionOpt.get();
        boolean isCorrect = question.getCorrectAnswer().equalsIgnoreCase(userAnswer.trim());

        result.put("success", true);
        result.put("correct", isCorrect);
        result.put("correctAnswer", question.getCorrectAnswer());
        result.put("message", isCorrect ? "🎉 Correct! Well done!" : "❌ Wrong! The correct answer was: " + question.getCorrectAnswer());
        return result;
    }
}
