"""Loopback-only educational Ollama assistant; no external dependencies."""
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent / "docs"
MODEL = os.environ.get("OLLAMA_MODEL", "llama3.2")
SYSTEM = """You are an educational pharmacovigilance tutor. Only explain general concepts
and fictional reporting examples. Never diagnose, recommend a medication or dosage,
advise stopping or changing medication, assess a real patient's case, determine
causality, or claim to submit an official report. Do not request personal data.
If a question involves actual symptoms or personal treatment, recommend professional
medical advice; for severe symptoms advise immediate emergency care. Acknowledge
uncertainty and do not invent references. Keep answers concise."""
EMERGENCY = ("difficulty breathing", "trouble breathing", "can't breathe", "cannot breathe",
             "face swelling", "facial swelling", "throat swelling", "collapse",
             "chest pain", "unconscious", "overdose", "suicid")
PERSONAL = ("my dose", "should i take", "should i stop", "can i take", "i took",
            "i have", "my symptoms", "my medication", "prescribe", "what dose",
            "how much should", "diagnose me", "my patient", "patient name")

def answer_question(question):
    q = question.casefold()
    if any(term in q for term in EMERGENCY):
        return "If this is happening in real life, seek emergency medical care immediately. Do not wait for a chatbot or complete a report first."
    if any(term in q for term in PERSONAL):
        return "This is an educational tool, not a medical advice service. Please discuss individual symptoms, medicines and treatment decisions with a qualified clinician or pharmacist."
    payload = json.dumps({"model": MODEL, "stream": False, "messages": [
        {"role": "system", "content": SYSTEM}, {"role": "user", "content": question}],
        "options": {"num_predict": 350, "temperature": 0.2}}).encode()
    req = Request("http://127.0.0.1:11434/api/chat", data=payload,
                  headers={"Content-Type": "application/json"})
    with urlopen(req, timeout=60) as response:
        data = json.load(response)
    result = data["message"]["content"]
    if not isinstance(result, str) or not result.strip():
        raise ValueError("Empty model response")
    return "Unverified AI explanation — for education only.\n\n" + result[:6000]

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        pass  # Do not record questions or access logs.

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")
        super().end_headers()

    def respond(self, status, data):
        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def allowed_host(self):
        port = self.server.server_port
        return self.headers.get("Host") in (f"127.0.0.1:{port}", f"localhost:{port}")

    def do_GET(self):
        if not self.allowed_host():
            self.respond(403, {"error": "Forbidden host"})
        elif self.path == "/api/status":
            self.respond(200, {"local_ai": True})
        else:
            super().do_GET()

    def do_POST(self):
        if not self.allowed_host() or self.headers.get("Origin") != "http://" + self.headers.get("Host", ""):
            return self.respond(403, {"error": "Forbidden origin"})
        if self.path != "/api/ask":
            return self.respond(404, {"error": "Not found"})
        if self.headers.get_content_type() != "application/json":
            return self.respond(415, {"error": "JSON required"})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 4096:
                return self.respond(413, {"error": "Invalid request size"})
            data = json.loads(self.rfile.read(size))
            q = data.get("question") if isinstance(data, dict) else None
            if not isinstance(q, str) or not 1 <= len(q.strip()) <= 600:
                return self.respond(400, {"error": "Enter a question of 1–600 characters."})
        except (ValueError, UnicodeError):
            return self.respond(400, {"error": "Invalid JSON"})
        try:
            self.respond(200, {"answer": answer_question(q.strip())})
        except (OSError, ValueError, KeyError, TypeError):
            self.respond(503, {"error": "Ollama unavailable. Start Ollama and install the configured model."})

if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 7860), Handler) as server:
        print("PV Assistant: http://127.0.0.1:7860 (local only)")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
