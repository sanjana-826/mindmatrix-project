/* ============================================
   chat.js — Student Lounge (Real-time-ish Chat)
   Uses polling every 2 seconds for new messages
   ============================================ */

let lastMessageId = 0;
let pollInterval = null;

document.addEventListener('DOMContentLoaded', async () => {
    const user = requireAuth();
    if (!user) return;
    renderNavbar('chat');

    // Load initial messages
    await loadMessages();

    // Start polling for new messages every 2 seconds
    pollInterval = setInterval(pollNewMessages, 2000);

    // Send message on Enter key
    const input = document.getElementById('chatInput');
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
});

// Clean up polling when leaving the page
window.addEventListener('beforeunload', () => {
    if (pollInterval) clearInterval(pollInterval);
});

async function loadMessages() {
    try {
        const messages = await apiGet('/chat/messages');
        const area = document.getElementById('messagesArea');
        area.innerHTML = '';

        if (messages.length === 0) {
            area.innerHTML = '<div class="no-messages">No messages yet. Start the conversation! 💬</div>';
            return;
        }

        messages.forEach(msg => appendMessage(msg));
        if (messages.length > 0) {
            lastMessageId = messages[messages.length - 1].id;
        }
        scrollToBottom();
    } catch (err) {
        console.error('Failed to load messages:', err);
        const area = document.getElementById('messagesArea');
        area.innerHTML = '<div class="no-messages" style="color:var(--danger)">Failed to connect. Is the backend running?</div>';
    }
}

async function pollNewMessages() {
    try {
        const messages = await apiGet(`/chat/messages?after=${lastMessageId}`);
        if (messages.length > 0) {
            // Remove "no messages" placeholder if present
            const noMsg = document.querySelector('.no-messages');
            if (noMsg) noMsg.remove();

            messages.forEach(msg => appendMessage(msg));
            lastMessageId = messages[messages.length - 1].id;
            scrollToBottom();
        }
    } catch (err) {
        // Silently fail on poll errors (backend might be temporarily down)
    }
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const user = getCurrentUser();
    input.value = '';
    input.focus();

    try {
        await apiPost('/chat/messages', {
            text: text,
            userId: user.userId,
            userEmail: user.email,
            displayName: user.displayName
        });
        // Message will appear via next poll, but also poll immediately
        await pollNewMessages();
    } catch (err) {
        showToast('Failed to send message', 'error');
        input.value = text; // Restore the message
    }
}

function appendMessage(msg) {
    const user = getCurrentUser();
    const isSent = msg.userId == user.userId;
    const area = document.getElementById('messagesArea');

    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${isSent ? 'sent' : 'received'}`;
    bubble.innerHTML = `
        <div class="msg-sender">${isSent ? 'You' : msg.displayName}</div>
        <div class="msg-text">${escapeHtmlChat(msg.text)}</div>
        <div class="msg-time">${formatTime(msg.timestamp)}</div>
    `;
    area.appendChild(bubble);
}

function scrollToBottom() {
    const area = document.getElementById('messagesArea');
    area.scrollTop = area.scrollHeight;
}

function escapeHtmlChat(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
