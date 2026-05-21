package com.mindmatrix.repository;

import com.mindmatrix.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * MessageRepository — handles database operations for chat messages.
 */
@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    // Get last 50 messages ordered by timestamp (most recent last)
    List<Message> findTop50ByOrderByTimestampAsc();

    // Get messages after a certain ID (for polling new messages)
    List<Message> findByIdGreaterThanOrderByTimestampAsc(Long id);
}
