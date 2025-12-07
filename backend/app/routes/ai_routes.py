from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import get_ai_response
from app.services.challenge_service import get_challenge_by_id

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    challenge_id: int


@router.post("/chat")
def chat(request: ChatRequest):
    challenge = get_challenge_by_id(request.challenge_id)

    ai_response = get_ai_response(
        request.message,
        challenge
    )

    return {"response": ai_response}