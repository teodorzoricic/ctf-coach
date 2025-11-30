hint_state = {}

def get_ai_response(message, challenge):
    if not challenge:
        return "No challenge selected."

    cid = challenge["id"]

    # init state
    if cid not in hint_state:
        hint_state[cid] = 0

    msg = message.lower()

    hints = [
        challenge["hints"]["1"],  # hard hint
        challenge["hints"]["2"],  # medium
        challenge["hints"]["3"],  # easy
    ]

    # only trigger hint logic if user asks for hint
    if "hint" in msg:
        index = min(hint_state[cid], 2)
        response = hints[index]
        hint_state[cid] += 1
    else:
        # normal AI coaching (MOCK OR REAL AI LATER)
        response = f"""
CTF COACH

Challenge: {challenge['title']}
Description: {challenge['description']}

Ask me for a hint if you're stuck.
"""

    return response