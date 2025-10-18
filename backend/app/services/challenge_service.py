import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
CHALLENGES_DIR = os.path.join(BASE_DIR, "challenges")


def load_challenges():
    files = os.listdir(CHALLENGES_DIR)
    challenges = []

    for f in files:
        with open(os.path.join(CHALLENGES_DIR, f), "r", encoding="utf-8") as file:
            challenges.append(json.load(file))

    return challenges


def load_challenge(challenge_id):
    file_path = os.path.join(CHALLENGES_DIR, f"{challenge_id}.json")

    with open(file_path, "r", encoding="utf-8") as f:
        return json.load(f)
    
def get_challenge_by_id(challenge_id: int):
    challenges = load_challenges()
    for c in challenges:
        if c["id"] == challenge_id:
            return c
    return None