package com.mindmatrix.repository;

import com.mindmatrix.model.DebugProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DebugProblemRepository — handles database operations for debug problems.
 */
@Repository
public interface DebugProblemRepository extends JpaRepository<DebugProblem, Long> {
    // JpaRepository gives us findAll(), findById(), save(), count(), etc. for free

    List<DebugProblem> findByLanguage(String language);

    List<DebugProblem> findByDifficulty(String difficulty);

    List<DebugProblem> findByLanguageAndDifficulty(String language, String difficulty);
}
