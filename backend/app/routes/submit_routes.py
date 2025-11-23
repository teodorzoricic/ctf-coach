from fastapi import APIRouter
from app.services.challenge_service import load_challenges

router = APIRouter()

user_score = 0
solved = set()

@router.post("/submit")
def submit_flag(data: dict):
    global user_score

    challenge_id = data["challenge_id"]
    flag = data["flag"]

    challenges = load_challenges()
    challenge = next(c for c in challenges if c["id"] == challenge_id)

    if challenge_id in solved:
        return {
            "message": "Already solved",
            "score": user_score
        }

    if flag == challenge["flag"]:
        solved.add(challenge_id)
        user_score += 100

        return {
            "message": "Correct!",
            "score": user_score
        }

    return {
        "message": "Wrong flag",
        "score": user_score
    }