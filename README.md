# CTF Coach

Small full-stack app for practicing CTF-style security challenges. Backend serves JSON-defined challenges with progressive hints and flag validation; frontend gives you a workspace to read prompts, submit flags, and chat with a hint-progressing coach.

![FastAPI](https://img.shields.io/badge/API-FastAPI-009688)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-000000)

## Features

- Challenge catalogue with web, crypto, and XSS examples
- Progressive hint system that reveals guidance step by step instead of dumping the solution
- Flag submission with simple scoring and solved tracking
- Coach service structured so the in-process hint logic can be swapped for a real LLM later
- FastAPI backend + Next.js frontend as separate apps

## Included challenges

| Challenge | Category | Goal |
| --- | --- | --- |
| Basic SQL Injection | Web | Authentication bypass via SQLi |
| Broken Hash Verification | Crypto | Why weak hashing fails |
| Reflected XSS | Web | How unsanitized input becomes executable |

## Architecture

```text
ctf-coach/
├── backend/
│   ├── app/
│   │   ├── challenges/     # JSON challenge definitions
│   │   ├── prompts/
│   │   ├── routes/
│   │   ├── services/
│   │   └── main.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── app/                # Next.js app router
└── docker-compose.yml
```

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/challenges` | List available challenges |
| `GET` | `/challenges/{id}` | Single challenge by id |
| `POST` | `/submit` | Validate a submitted flag |
| `GET` | `/hint/{level}` | Hint for the current challenge |
| `POST` | `/chat` | Coach response (uses hint state) |

## Run locally

Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend at `http://127.0.0.1:8000`, frontend at `http://localhost:3000`.

## Environment

```bash
OPENAI_API_KEY=
```

Optional. The coach currently runs the hint progression in-process; the env slot is there so the chat endpoint can be wired to a real model without restructuring.

## Use it responsibly

For learning. Run it locally — don't aim the techniques at anything you don't own or have permission to test.
