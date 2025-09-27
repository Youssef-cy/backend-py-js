import firebase_admin
from firebase_admin import credentials, firestore

#  service account
cred = credentials.Certificate("py/firebase_key.json")

# link project
firebase_admin.initialize_app(cred)

# connect Firestore
db = firestore.client()

# add data
doc_ref = db.collection("users").document("youssef")
doc_ref.set({
    "name": "Youssef",
    "role": "developer"
})

print("add data done")
