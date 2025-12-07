from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.challenge_routes import router as challenge_router

from app.routes.ai_routes import router as ai_router

from app.routes.hint_routes import router as hint_router

from app.routes.submit_routes import router as submit_router

app = FastAPI(title="CTF Coach API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(challenge_router)
app.include_router(ai_router)
app.include_router(hint_router)
app.include_router(submit_router)

@app.get("/")
def root():
    return {
        "message": "CTF Coach API is running"
    }

@app.get("/health")
def health():
    return {
        "status": "ok"
    }