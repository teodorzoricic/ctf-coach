from fastapi import APIRouter
from app.services.challenge_service import load_challenge

router = APIRouter()

@router.get("/hint/{level}")
def get_hint(level: int):
    challenge = load_challenge("basic_sqli.json")

    hints = challenge["hints"]

    return {
        "level": level,
        "hint": hints[str(level)]
    }