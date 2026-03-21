import firebase_admin
from firebase_admin import credentials
import os

def initialize_firebase():
    cred_path = os.environ.get('FIREBASE_CREDENTIALS_PATH', 'backend/app/firebase_admin/service_account.json')
    
    if os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        if not firebase_admin._apps:
            firebase_admin.initialize_app(cred)
    else:
        print(f"Warning: Firebase credentials file not found at {cred_path}")
