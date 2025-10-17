document.addEventListener("DOMContentLoaded", () => {
    const chatWindow = document.getElementById("chat-window");
    const userInput = document.getElementById("user-input");
    const sendButton = document.getElementById("send-button");
    const darkModeToggle = document.getElementById("dark-mode-toggle");
    const modelSelector = document.getElementById("model-selector");
    const body = document.body;

    // Store the conversation history
    let conversationHistory = [];

    /**
     * Parses the JSON response from the new API.
     * @param {string} responseText - The raw text from the API response.
     * @returns {string} The assistant's message content.
     */
    const parseApiResponse = (responseText) => {
        try {
            const responseJson = JSON.parse(responseText);
            if (responseJson.choices && responseJson.choices[0] && responseJson.choices[0].message) {
                return responseJson.choices[0].message.content;
            } else {
                return "Sorry, I received an unexpected response format.";
            }
        } catch (error) {
            console.error("Failed to parse JSON response:", error);
            // Return a snippet of the raw text for debugging if it's not too long
            return `Sorry, I couldn't understand the response. (Received: ${responseText.substring(0, 100)}...)`;
        }
    };

    /**
     * Adds a new message to the chat window.
     * @param {string} content - The text content of the message.
     * @param {string} sender - 'user' or 'bot'.
     */
    const addMessage = (content, sender) => {
        // Add the message to our history for the API call
        if (sender === 'user') {
            conversationHistory.push({ role: "user", content: content });
        } else if (sender === 'bot') {
            conversationHistory.push({ role: "assistant", content: content });
        }

        const messageDiv = document.createElement("div");
        messageDiv.className = `message ${sender}-message`;

        const messageContentDiv = document.createElement("div");
        messageContentDiv.className = "message-content";

        const p = document.createElement("p");
        p.className = "message-text";
        p.textContent = content;

        const metaDiv = document.createElement("div");
        metaDiv.className = "message-meta";

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const timestampSpan = document.createElement("span");
        timestampSpan.className = "timestamp";
        timestampSpan.textContent = timestamp;

        metaDiv.appendChild(timestampSpan);

        if (sender === 'bot') {
            const copyButton = document.createElement("button");
            copyButton.className = "copy-button";
            copyButton.title = "Copy text";
            copyButton.innerHTML = `<span class="material-symbols-outlined" style="font-size: 16px;">content_copy</span>`;
            copyButton.addEventListener("click", () => {
                const textToCopy = p.textContent;
                const textArea = document.createElement("textarea");
                textArea.value = textToCopy;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    copyButton.innerHTML = `<span class="material-symbols-outlined" style="font-size: 16px;">done</span>`;
                    setTimeout(() => {
                        copyButton.innerHTML = `<span class="material-symbols-outlined" style="font-size: 16px;">content_copy</span>`;
                    }, 1500);
                } catch (err) { console.error('Failed to copy text: ', err); }
                document.body.removeChild(textArea);
            });
            metaDiv.appendChild(copyButton);
        }
        
        messageContentDiv.appendChild(p);
        messageContentDiv.appendChild(metaDiv);
        
        messageDiv.appendChild(messageContentDiv);
        
        chatWindow.appendChild(messageDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    };

    const getAiResponse = async () => {
        const API_URL = "https://chat.typegpt.net/api/openai/v1/chat/completions";

        /**
         * Formats the model name for the API call.
         * It takes the selected value, removes any prefix before a '/', and ensures the '@OpenAI' suffix is present.
         * @param {string} modelValue - The value from the model selector.
         * @returns {string} The formatted model name for the API.
         */

        const payload = {
            "messages": conversationHistory,
            "stream": false,
            "model": modelSelector.value,
            "temperature": 1,
            "presence_penalty": 0,
            "frequency_penalty": 0,
            "top_p": 1,
            "max_tokens": 4000
        };
        const typingIndicator = document.createElement("div");
        typingIndicator.className = "message bot-message";
        typingIndicator.innerHTML = `<div class="message-content"><p class="message-text">...</p></div>`;
        chatWindow.appendChild(typingIndicator);
        chatWindow.scrollTop = chatWindow.scrollHeight;
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            chatWindow.removeChild(typingIndicator);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const responseText = await response.text();
            const parsedMessage = parseApiResponse(responseText);
            addMessage(parsedMessage, "bot");

        } catch (error) {
            console.error("Error fetching AI response:", error);
            if (chatWindow.contains(typingIndicator)) chatWindow.removeChild(typingIndicator);
            addMessage("Error: The request failed. This may be due to the browser's CORS policy. Please check the console for details.", "bot");
        }
    };
    
    const sendMessage = () => {
        const message = userInput.value.trim();
        if (message) {
            addMessage(message, "user");
            userInput.value = "";
            getAiResponse();
        }
    };
    
    // Initial bot message doesn't need to be in history until a user replies
    const initialMessage = "Hello! I'm ReAi. How can I assist you today?";
    addMessage(initialMessage, "bot");
    conversationHistory = [{ role: "assistant", content: initialMessage }];

    // Dark Mode Logic
    darkModeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        const isDarkMode = body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDarkMode ? "dark" : "light");
        darkModeToggle.querySelector('span').textContent = isDarkMode ? 'light_mode' : 'dark_mode';
    });

    // Check for saved theme preference on page load
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        darkModeToggle.querySelector('span').textContent = 'light_mode';
    }

    sendButton.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", (e) => e.key === "Enter" && sendMessage());
});
