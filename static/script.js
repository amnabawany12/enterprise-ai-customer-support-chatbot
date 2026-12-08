
const messages = [];

const messagesContainer = document.getElementById("messages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatArea = document.getElementById("chatArea");

// Format AI responses safely
function formatMessage(content) {
    const escaped = content
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    return escaped
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>")
        .replace(/\n/g, "<br>");
}

// Display messages
function addMessage(role, content) {
    const message = document.createElement("div");
    message.className = `message ${role}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = role === "user" ? "You" : "AI";

    const text = document.createElement("div");
    text.className = "message-content";

    if (role === "assistant") {
        text.innerHTML = formatMessage(content);
    } else {
        text.textContent = content;
    }

    if (role === "user") {
        message.appendChild(text);
        message.appendChild(avatar);
    } else {
        message.appendChild(avatar);
        message.appendChild(text);
    }

    messagesContainer.appendChild(message);
    chatArea.scrollTop = chatArea.scrollHeight;
}

// Show typing indicator
function showTyping() {
    const typing = document.createElement("div");

    typing.id = "typing";
    typing.className = "typing";
    typing.textContent = "AI is thinking...";

    messagesContainer.appendChild(typing);
    chatArea.scrollTop = chatArea.scrollHeight;
}

// Remove typing indicator
function removeTyping() {
    const typing = document.getElementById("typing");

    if (typing) {
        typing.remove();
    }
}

// Send message
async function sendMessage() {
    const text = userInput.value.trim();

    if (!text || sendBtn.disabled) {
        return;
    }

    welcomeScreen.style.display = "none";

    messages.push({
        role: "user",
        content: text
    });

    addMessage("user", text);

    userInput.value = "";
    userInput.style.height = "auto";

    sendBtn.disabled = true;

    showTyping();

    try {
        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                messages: messages
            })
        });

        const data = await response.json();

        removeTyping();

        if (!response.ok) {
            throw new Error(
                data.error || "Something went wrong."
            );
        }

        messages.push({
            role: "assistant",
            content: data.response
        });

        addMessage("assistant", data.response);

    } catch (error) {
        removeTyping();

        addMessage(
            "assistant",
            "Sorry, " + error.message
        );

    } finally {
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// Suggested questions
function sendSuggestion(text) {
    userInput.value = text;
    sendMessage();
}

// Start a new conversation
function clearChat() {
    messages.length = 0;
    messagesContainer.innerHTML = "";

    welcomeScreen.style.display = "block";

    userInput.value = "";
    userInput.style.height = "auto";

    userInput.focus();
}

// Enter sends message
// Shift + Enter creates a new line
function handleKeyPress(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Automatically adjust textarea height
userInput.addEventListener("input", () => {
    userInput.style.height = "auto";

    userInput.style.height =
        Math.min(userInput.scrollHeight, 120) + "px";
});

// Keyboard event listener
userInput.addEventListener("keydown", handleKeyPress);
