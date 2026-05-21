package com.mindmatrix.repository;

import com.mindmatrix.model.QuizQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * QuizQuestionRepository — handles database operations for quiz questions.
 */
@Repository
public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, Long> {
    // JpaRepository gives us findAll(), findById(), save(), count(), etc. for free

    List<QuizQuestion> findByDifficulty(String difficulty);
}
