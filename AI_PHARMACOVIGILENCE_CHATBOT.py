import os
from dotenv import load_dotenv
from openai import OpenAI
import gradio as gr

MODEL = "llama3.2"

ollama_url = "http://localhost:11434/v1"

ollama = OpenAI(
    base_url=ollama_url,
    api_key="ollama"
)

system_message = """
You are an AI Pharmacovigilance Assistant.

Your job is to assist users with:

• Drug safety
• Adverse Drug Reactions (ADR)
• Side effects
• Medication guidance
• Pharmacovigilance terminology

Do not diagnose diseases.

Do not prescribe medications.

If the user reports a possible ADR,
guide them to report it properly.
"""

force_dark_mode = """
function refresh() {
    const url = new URL(window.location);
    if (url.searchParams.get('__theme') !== 'light') {
        url.searchParams.set('__theme', 'light');
        window.location.href = url.href;
    }
}
"""

def chat(message, history):

    messages = [
        {"role": "system", "content": system_message}
    ]

    messages.extend(history)

    messages.append(
        {
            "role": "user",
            "content": message
        }
    )

    stream = ollama.chat.completions.create(
        model=MODEL,
        messages=messages,
        stream=True
    )

    response = ""

    for chunk in stream:
        content = chunk.choices[0].delta.content or ""
        response += content
        yield response


gr.ChatInterface(fn=chat,type="messages",js=force_dark_mode).launch(inbrowser=True)