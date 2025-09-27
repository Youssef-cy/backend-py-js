import firebase_admin
from firebase_admin import credentials, auth

# init app
cred = credentials.Certificate("firebase_key.json")
firebase_admin.initialize_app(cred)

# create user
user = auth.create_user(
    email="testuser@example.com",
    email_verified=False,
    password="myStrongPassword123",
    display_name="Test User",
    disabled=False
)

print("✅ User created:", user.uid)
