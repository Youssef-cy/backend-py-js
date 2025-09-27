import firebase_admin
from firebase_admin import credentials, firestore

# download key
cred = credentials.Certificate("py/firebase_key.json")
firebase_admin.initialize_app(cred)

# connect Firestore
db = firestore.client()

# fetch Collection
users_ref = db.collection("users")
docs = users_ref.stream()

for doc in docs:
    print(f"{doc.id} => {doc.to_dict()}")

# fetch by ID
doc_ref = db.collection("users").document("youssef")
doc = doc_ref.get()
if doc.exists:
    print("User data:", doc.to_dict())
else:
    print("❌ No such document!")

# fetch by role 
query = db.collection("users").where("role", "==", "developer").stream()
for doc in query:
    print("Developer:", doc.to_dict())
