import firebase_admin
from firebase_admin import credentials, auth

# init app
cred = credentials.Certificate("firebase_key.json")
firebase_admin.initialize_app(cred)

user = auth.get_user_by_email("testuser@example.com")
print("UID:", user.uid)
print("Name:", user.display_name)
