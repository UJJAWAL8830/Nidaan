from flask import Blueprint, request, jsonify
from ..services.nlp_processor import process_text

triage_bp = Blueprint('triage', __name__)

@triage_bp.route('/api/triage', methods=['POST'])
def process_triage():
    data = request.json
    user_message = data.get("message", "")
    
    # Process text through the NLP processor (which mocks Sarvam AI connection)
    response_data = process_text(user_message, target_lang="en")
    
    # Return simulated AI reply payload
    return jsonify({
        "message": "Triage route active", 
        "reply": response_data.get("reply", "Error generating response.")
    }), 200
