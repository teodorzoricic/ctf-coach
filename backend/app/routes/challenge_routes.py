from fastapi import APIRouter
from app.services.challenge_service import load_challenges, load_challenge

router = APIRouter()

@router.get("/challenges")
def get_all_challenges():
    return load_challenges()


@router.get("/challenges/{challenge_id}")
def get_one_challenge(challenge_id: str):
    return load_challenge(challenge_id)