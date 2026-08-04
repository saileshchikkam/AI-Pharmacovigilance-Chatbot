# 🩺 AI Pharmacovigilance Chatbot

An AI-powered **Pharmacovigilance Chatbot** built using **Python**, **Gradio**, and **Ollama**. The chatbot runs entirely on your local machine using open-source Large Language Models (LLMs) such as **Llama 3.2**, **Phi-4 Mini**, or **Qwen3**, without requiring any paid API or cloud service.

---

# 📌 Project Overview

This project aims to build an intelligent chatbot that assists users with pharmacovigilance-related queries, including:

* Drug safety information
* Adverse Drug Reaction (ADR) guidance
* Medication side effects
* Pharmacovigilance terminology
* General medicine safety awareness

> **Note:** This chatbot is intended for educational and research purposes. It does **not** replace professional medical advice.

---

# 🚀 Features

* Completely local execution using Ollama
* No OpenAI or Gemini API required
* Interactive Gradio web interface
* Streaming AI responses
* Modular codebase for future enhancements
* Easy integration with Pharmacovigilance applications
* Ready for future RAG integration

---

# 🛠 Tech Stack

| Technology        | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| Python            | Programming Language                                 |
| Ollama            | Local LLM Runtime                                    |
| Gradio            | Web Interface                                        |
| OpenAI Python SDK | Communicates with Ollama using OpenAI-compatible API |
| Python Dotenv     | Environment Variable Management                      |

---

# 📂 Project Structure

```text
AI_ChatBot_for_APP/
│
├── .venv/
│
├── AI_PHARMACOVIGILENCE_CHATBOT.py
│
├── requirements.txt
│
├── README.md
│
├── .gitignore
│
└── assets/
```

---

# 💻 System Requirements

* Windows 10/11
* Python 3.11 or newer
* Git (optional)
* VS Code (Recommended)
* Ollama installed

---

# Step 1 — Clone the Repository

```bash
git clone <repository-url>
```

or download the ZIP file and extract it.

Open the project folder in VS Code.

---

# Step 2 — Create Virtual Environment

Open Terminal:

```powershell
python -m venv .venv
```

---

# Step 3 — Activate Virtual Environment

### PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
```

### Command Prompt

```cmd
.venv\Scripts\activate
```

You should now see:

```text
(.venv)
```

before your terminal path.

---

# Step 4 — Upgrade pip

```bash
python -m pip install --upgrade pip
```

---

# Step 5 — Install Project Dependencies

Install all required packages:

```bash
pip install openai
pip install gradio==5.25.2
pip install python-dotenv
pip install requests
```

or simply install from:

```bash
pip install -r requirements.txt
```

---

# Step 6 — Install Ollama

Download and install Ollama:

https://ollama.com/download

After installation verify:

```bash
ollama --version
```

---

# Step 7 — Download an LLM

Example:

```bash
ollama pull llama3.2
```

Other supported models:

```bash
ollama pull phi4-mini
```

```bash
ollama pull qwen3
```

List installed models:

```bash
ollama list
```

---

# Step 8 — Start Ollama

Normally Ollama starts automatically.

Verify:

```bash
ollama serve
```

If already running you'll receive a message indicating the server is already active.

Default endpoint:

```text
http://localhost:11434
```

---

# Step 9 — Verify Installed Packages

```bash
pip list
```

You should see packages including:

* openai
* gradio
* requests
* python-dotenv

---

# Step 10 — Run the Chatbot

```bash
python AI_PHARMACOVIGILENCE_CHATBOT.py
```

If successful:

```text
Running on local URL:
http://127.0.0.1:7860
```

Open the URL in your browser.

---

# ⚙️ Configuration

Current model:

```python
MODEL = "llama3.2"
```

To switch models:

```python
MODEL = "phi4-mini"
```

or

```python
MODEL = "qwen3"
```

---

# Current System Prompt

The chatbot currently acts as an AI Pharmacovigilance Assistant.

Responsibilities include:

* Drug safety
* ADR guidance
* Medication information
* Side effects
* Pharmacovigilance concepts

Restrictions:

* No diagnosis
* No prescribing medicines
* Encourage ADR reporting where appropriate

---

# Common Commands

Activate virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Freeze dependencies:

```bash
pip freeze > requirements.txt
```

Run chatbot:

```bash
python AI_PHARMACOVIGILENCE_CHATBOT.py
```

List Ollama models:

```bash
ollama list
```

Download model:

```bash
ollama pull llama3.2
```

---

# Troubleshooting

## ModuleNotFoundError

Install the missing package:

```bash
pip install <package_name>
```

Example:

```bash
pip install requests
```

---

## Ollama Connection Error

Ensure Ollama is running:

```bash
ollama serve
```

Verify the URL:

```text
http://localhost:11434/v1
```

---

## Model Not Found

Check installed models:

```bash
ollama list
```

Download if necessary:

```bash
ollama pull llama3.2
```

---

## Virtual Environment Not Activated

Activate:

```powershell
.\.venv\Scripts\Activate.ps1
```

---

# Future Enhancements

* Conversation memory
* Retrieval-Augmented Generation (RAG)
* Drug database integration
* ADR report generation
* PDF document analysis
* WHO/FDA guideline support
* Multi-model support
* Authentication
* Report export (PDF/CSV)
* Deployment

---

# License

This project is intended for educational and research purposes.

---

# Author

**Sailesh Chikkam**

B.Tech – Computer Science Engineering (AI & ML)

AI • Machine Learning • Generative AI • Pharmacovigilance
