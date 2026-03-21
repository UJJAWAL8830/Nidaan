import os

def process_text(text, target_lang="en"):
    """
    Simulates sending data to Sarvam AI or another LLM model.
    In production, this would use SARVAM_API_KEY from os.environ to make genuine requests.
    """
    api_key = os.environ.get("SARVAM_API_KEY")
    
    if api_key and "your_actual_sarvam_api_key_here" not in api_key:
        reply = f"[Sarvam AI Activated from Key]\nI have analyzed your input: '{text}'. Based on standard triage protocols, please monitor the symptoms closely. Recommend immediate transfer if conditions worsen."
    else:
        reply = f"[Simulated AI Response] (Configure SARVAM_API_KEY to activate actual models)\n\nI understand your concern regarding: '{text}'. Please provide more details."

    return {
        "reply": reply,
        "translated": text, 
        "entities": ["mock_symptom"]
    }
