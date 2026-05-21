package com.mindmatrix.repository;

import com.mindmatrix.model.DsaProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DsaProblemRepository — handles database operations for DSA problems.
 */
@Repository
public interface DsaProblemRepository extends JpaRepository<DsaProblem, Long> {
    // JpaRepository gives us findAll(), findById(), save(), count(), etc. for free

    List<DsaProblem> findByTopic(String topic);

    List<DsaProblem> findByDifficulty(String difficulty);

    List<DsaProblem> findByTopicAndDifficulty(String topic, String difficulty);
}
