
# Enterprise AI Customer Support Chatbot

## Project Overview

Enterprise AI Customer Support Chatbot is an AI-powered customer support application designed to help businesses automate customer interactions.

It uses the Groq API and a large language model to understand customer questions and generate helpful responses.

## Features

- AI-powered customer support
- Professional AI assistant persona
- Conversation memory
- Real-time chat interface
- Suggested customer questions
- Typing indicator
- Error handling
- Secure API key management
- Responsive user interface

## Technologies Used

- Python
- Flask
- Groq API
- HTML
- CSS
- JavaScript
- python-dotenv
- Vercel

## Project Structure

```text
enterprise-ai-chatbot/
├── app.py
├── requirements.txt
├── vercel.json
├── README.md
├── .env
├── .env.example
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd enterprise-ai-chatbot
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the environment

Windows:

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure API key

Create a `.env` file and add:

```env
GROQ_API_KEY=your_groq_api_key
FLASK_DEBUG=true
```

### 6. Run the application

```bash
python app.py
```

Open:

http://127.0.0.1:5000

## AI Integration

The application uses Groq API with the
openai/gpt-oss-120b model to generate
intelligent customer support responses.

## Conversation Memory

Previous user and assistant messages are
sent to the AI model to maintain context
during a conversation.

## Security

- API keys are stored in environment variables.
- `.env` is excluded from GitHub.
- `.env.example` provides a safe configuration template.

## Deployment

The application is configured for deployment
on Vercel.

Add GROQ_API_KEY in Vercel Environment Variables.

## Screenshots

Add screenshots of the working application here.

## Author

Amna Bawany

## Project Type

Industry AI Project
