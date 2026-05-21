package com.mindmatrix.service;

import com.mindmatrix.model.Message;
import com.mindmatrix.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * ChatService — handles sending and retrieving chat messages.
 */
@Service
public class ChatService {

    @Autowired
    private MessageRepository messageRepository;

    /**
     * Get the last 50 messages (for initial chat load).
     */
    public List<Message> getRecentMessages() {
        return messageRepository.findTop50ByOrderByTimestampAsc();
    }

    /**
     * Get messages newer than the given ID (for polling).
     * The frontend sends the last message ID it has,
     * and we return only newer messages.
     */
    public List<Message> getNewMessages(Long afterId) {
        return messageRepository.findByIdGreaterThanOrderByTimestampAsc(afterId);
    }

    /**
     * Send a new message.
     */
    public Message sendMessage(String text, Long userId, String userEmail, String displayName) {
        Message message = new Message(text, userId, userEmail, displayName);
        return messageRepository.save(message);
    }
}
