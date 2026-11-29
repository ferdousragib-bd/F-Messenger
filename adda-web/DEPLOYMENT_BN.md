# Adda Web — Firebase deploy (বাংলা)

Adda Web-এর Firebase project ID: `adda-social-bab85`।

## Firebase CLI login ছাড়াই deploy

এই repository-তে **Actions → Deploy Adda Web to Firebase → Run workflow** ব্যবহার করা যাবে। আগে একবার GitHub repository secret যোগ করতে হবে:

1. Firebase Console-এ `adda-social-bab85` project খুলুন।
2. Google Cloud IAM & Admin থেকে একটি service account তৈরি করুন।
3. Service account-কে এই role/permission দিন: **Firebase Hosting Admin** (`roles/firebasehosting.admin`), **Firebase Rules Admin** (`roles/firebaserules.admin`), **Cloud Datastore User** (`roles/datastore.user`) এবং প্রথম Admin bootstrap করতে চাইলে **Firebase Authentication Admin** (`roles/firebaseauth.admin`)।
4. JSON key তৈরি করে সম্পূর্ণ JSON GitHub repository-এর **Settings → Secrets and variables → Actions → New repository secret**-এ যোগ করুন।
5. Secret-এর নাম হুবহু লিখুন: `ADDA_FIREBASE_SERVICE_ACCOUNT_JSON`।

JSON key কখনো source code, chat, বা public repository-তে রাখবেন না।

Workflow চালালে এটি:
- পুরোনো user profile document থেকে email field সরাবে;
- Adda-এর Firestore Security Rules publish করবে;
- `adda-web` folder Firebase Hosting-এ deploy করবে।

## Admin নিরাপত্তা

Admin access Firebase Authentication custom claim `admin: true` দিয়ে নির্ধারিত হয়। সাধারণ ব্যবহারকারী নিজের account বা Firestore document থেকে admin হতে পারবে না। প্রথম admin-কে trusted Firebase Admin SDK দিয়ে custom claim দিতে হবে; কোনো সাধারণ account-কে অনুমান করে admin করা যাবে না।

## প্রথম Admin নির্ধারণ

প্রথম Admin account নিজে থেকে তৈরি হবে না—এটি নিরাপত্তার জন্য। Firebase Console → Authentication → Users থেকে নির্দিষ্ট account-এর UID কপি করুন। এরপর GitHub → Actions → **Bootstrap Adda Admin** → Run workflow-তে সেই UID দিন। একই `ADDA_FIREBASE_SERVICE_ACCOUNT_JSON` secret ব্যবহৃত হবে। ওই account-কে Admin claim দেওয়ার পর ব্যবহারকারীকে Adda থেকে sign out করে আবার sign in করতে হবে। অন্য কোনো account-কে Admin করার আগে UID ভালোভাবে যাচাই করুন।
