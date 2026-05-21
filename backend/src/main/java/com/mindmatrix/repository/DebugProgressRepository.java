package com.mindmatrix.repository;

import com.mindmatrix.model.DebugProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DebugProgressRepository extends JpaRepository<DebugProgress, Long> {

    List<DebugProgress> findByUserId(Long userId);

    boolean existsByUserIdAndLanguageAndQuestionId(Long userId, String language, String questionId);
}
