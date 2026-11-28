
const chatbotPanel = document.getElementById("chatbotPanel");
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotMessages = document.getElementById("chatbotMessages");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotSend = chatbotForm.querySelector("button");

let isWaitingForReply = false;

// Scroll to the latest message
function scrollToLatestMessage() {
    requestAnimationFrame(() => {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    });
}

// Convert basic Markdown to safe HTML

function formatBotMessage(text) {

    const lines = text.split("\n");

    return lines
        .map(line => {

            // Escape HTML characters
            let safeLine = line.replace(/[&<>"']/g, character => {
                const entities = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                };

                return entities[character];
            });

            // Convert Markdown bold into HTML bold
            safeLine = safeLine.replace(
                /\*\*(.*?)\*\*/g,
                "<strong>$1</strong>"
            );

            // Keep empty lines from creating extra gaps
            return safeLine || null;

        })
        .filter(line => line !== null)
        .join("<br>");
}


// Open chatbot
function openChatbot() {
    chatbotPanel.classList.add("open");
    chatbotToggle.setAttribute("aria-expanded", "true");

    scrollToLatestMessage();
    chatbotInput.focus();
}

// Close chatbot
function closeChatbot() {
    chatbotPanel.classList.remove("open");
    chatbotToggle.setAttribute("aria-expanded", "false");

    chatbotToggle.focus();
}

// Add message in conversation order
function addMessage(text, sender) {
    const message = document.createElement("div");

    message.className = `chatbot-message ${sender}`;

    if (sender === "bot") {
        message.innerHTML = formatBotMessage(text);
    } else {
        message.textContent = text;
    }

    // Explicit alignment
    message.style.textAlign = "left";
    message.style.alignSelf =
        sender === "user" ? "flex-end" : "flex-start";

    // Always append after the previous message
    chatbotMessages.appendChild(message);

    scrollToLatestMessage();

    return message;
}

// Enable and disable chat controls
function setChatDisabled(disabled) {
    chatbotInput.disabled = disabled;
    chatbotSend.disabled = disabled;

    document.querySelectorAll(".chatbot-suggestions button")
        .forEach(button => {
            button.disabled = disabled;
        });
}

// Send question to Gemini
async function askQuestion(question) {
    const cleanedQuestion = question.trim();

    if (!cleanedQuestion || isWaitingForReply) {
        return;
    }

    isWaitingForReply = true;
    setChatDisabled(true);

    // 1. Display visitor question
    addMessage(cleanedQuestion, "user");

    // 2. Display loading message after visitor question
    const loadingMessage = addMessage("Thinking...", "bot");

    try {
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: cleanedQuestion
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // 3. Display formatted AI answer
        loadingMessage.innerHTML = formatBotMessage(
            data.answer || "Sorry, I could not generate an answer."
        );

    } catch (error) {
        console.error("Chatbot error:", error);

        loadingMessage.textContent =
            "Sorry, I couldn't connect to the AI assistant. Please try again.";

    } finally {
        isWaitingForReply = false;
        setChatDisabled(false);

        scrollToLatestMessage();
        chatbotInput.focus();
    }
}

// Open and close events
chatbotToggle.addEventListener("click", () => {
    if (chatbotPanel.classList.contains("open")) {
        closeChatbot();
    } else {
        openChatbot();
    }
});

chatbotClose.addEventListener("click", closeChatbot);

// Submit typed question
chatbotForm.addEventListener("submit", event => {
    event.preventDefault();

    if (isWaitingForReply) return;

    const question = chatbotInput.value.trim();

    if (!question) return;

    chatbotInput.value = "";
    askQuestion(question);
});

// Suggested questions
document.querySelectorAll(".chatbot-suggestions button")
    .forEach(button => {
        button.addEventListener("click", () => {
            if (isWaitingForReply) return;

            askQuestion(button.dataset.question);
        });
    });
