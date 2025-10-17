# ReAi - Chat

ReAi Chat is a sleek, modern, and professional web-based chat application that interfaces with advanced AI models. It provides a clean, user-friendly interface for interacting with various large language models, complete with features like model switching and a dark mode for comfortable viewing.

## ✨ Features

* **Modern & Responsive UI**: Clean and professional design that works on all screen sizes.
* **AI Model Selector**: Easily switch between a wide variety of cutting-edge AI models from different providers.
* **Dark & Light Modes**: A theme toggle for a comfortable user experience in any lighting condition. User preference is saved in the browser.
* **Conversation History**: The application maintains the context of the current conversation to provide coherent responses.
* **Copy Message**: A convenient button to copy the AI's response to the clipboard.
* **Timestamps**: Each message is timestamped for clarity.
* **Typing Indicator**: Provides visual feedback while waiting for the AI to respond.

## 🚀 How to Use

To run this project locally, follow these simple steps:

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/Haro321/reai-chat.git](https://github.com/Haro321/reai-chat.git)
    ```

2.  **Navigate to the Directory**
    ```bash
    cd reai-chat
    ```

3.  **Open the Application**
    Simply open the `index.html` file in your favorite web browser.

**Note:** The application makes direct API calls from the browser. Due to CORS (Cross-Origin Resource Sharing) security policies, these requests may be blocked by the browser. For full functionality, it may be necessary to run the application through a local server or use a browser extension to bypass CORS for development purposes.

## 🛠️ Technologies Used

* **HTML5**: For the structure and content of the application.
* **CSS3**: For styling, layout, and animations, including a dark mode theme.
* **JavaScript (ES6+)**: For all client-side logic, including API calls, DOM manipulation, and handling user interactions.

## ✅ To-Do List

Here are some planned features and improvements for the future:

-   [ ] **Streaming Responses**: Implement handling for streamed API responses to show the AI's text as it's being generated.
-   [ ] **Conversation Persistence**: Save chat history to `localStorage` so conversations are not lost when the page is reloaded.
-   [ ] **"New Chat" Button**: Add a button to clear the current conversation and start a new one.
-   [ ] **Markdown & Code Formatting**: Render markdown in the AI's responses, including syntax highlighting for code blocks.
-   [ ] **Improved Error Handling**: Display more specific error messages based on the API response status.
-   [ ] **Settings Modal**: Create a settings modal to manage API keys (if applicable) or other user preferences.
-   [ ] **Mobile UI Enhancements**: Further refine the user interface for a better experience on mobile devices.

## 📄 License

This project is open-source and available for anyone to use.
