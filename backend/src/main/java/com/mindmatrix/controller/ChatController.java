package com.mindmatrix.controller;

import com.mindmatrix.model.Message;
import com.mindmatrix.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * ChatController — REST endpoints for real-time-ish chat.
 * 
 * GET  /api/chat/messages           — Get last 50 messages
 * GET  /api/chat/messages?after=ID  — Get messages after a given ID (polling)
 * POST /api/chat/messages           — Send a new message
 */
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    /**
     * Get messages.
     * If ?after=ID is provided, returns only new messages after that ID.
     * Otherwise, returns the last 50 messages.
     */
    @GetMapping("/messages")
    public ResponseEntity<List<Message>> getMessages(
            @RequestParam(required = false) Long after) {

        if (after != null) {
            return ResponseEntity.ok(chatService.getNewMessages(after));
        }
        return ResponseEntity.ok(chatService.getRecentMessages());
    }

    /**
     * Send a new message.
     * Request body: { "text": "...", "userId": 1, "userEmail": "...", "displayName": "..." }
     */
    @PostMapping("/messages")
    public ResponseEntity<Message> sendMessage(@RequestBody Map<String, Object> body) {
        String text = body.get("text").toString();
        Long userId = Long.valueOf(body.get("userId").toString());
        String userEmail = body.get("userEmail").toString();
        String displayName = body.get("displayName").toString();

        Message message = chatService.sendMessage(text, userId, userEmail, displayName);
        return ResponseEntity.ok(message);
    }
}
