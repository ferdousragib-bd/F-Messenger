# Adda Social — Firebase-connected web app

এই ফোল্ডারের `index.html` হলো মূল Adda Bengali Social Media MVP-এর Firebase-সংযুক্ত সংস্করণ। Firebase project: `adda-social-bab85`।

## সংযুক্ত ফিচার
- Firebase Authentication: Email/Password signup, login, logout এবং password reset
- Firestore user profiles
- Posts: তৈরি, সম্পাদনা, মুছে ফেলা ও ফিডে রিয়েল-টাইম আপডেট
- Likes: `likes` collection-এ user-ভিত্তিক document
- Comments: `comments` collection-এ আলাদা document
- Direct messages: sender/receiver-ভিত্তিক Firestore documents ও live updates
- Notifications: Firestore-এ সংরক্ষণ ও live updates
- Admin menu: শুধুমাত্র Firebase ID token-এর `admin: true` custom claim থাকলে দেখা যায়

## Firebase সেটআপ ও Deploy
1. Firebase Console-এ `adda-social-bab85` project খুলুন।
2. Authentication → Sign-in method → Email/Password Enabled রাখুন।
3. Firestore Database তৈরি/চালু রাখুন।
4. এই ফোল্ডার থেকে Firebase CLI দিয়ে project target করুন:
   `firebase use adda-social-bab85`
5. Firestore security rules প্রকাশ করুন:
   `firebase deploy --only firestore:rules --project adda-social-bab85`
6. Hosting প্রকাশ করুন:
   `firebase deploy --only hosting --project adda-social-bab85`

`firebase.json`-এর hosting public directory হলো এই ফোল্ডার। Root F-Messenger config বা project `f-messenger-9f14a` পরিবর্তন করবেন না।

## Admin নিরাপত্তা
কোনো signup form বা client-side profile field থেকে Admin হওয়া যায় না। Admin claim শুধু trusted Firebase Admin SDK environment থেকে project owner সেট করবেন। Service-account private key, password বা OTP কাউকে দেবেন না।

প্রথম Admin নির্ধারণ করতে Firebase Authentication থেকে সেই ব্যক্তির UID সংগ্রহ করুন। তারপর service-account JSON-কে `GOOGLE_APPLICATION_CREDENTIALS` environment variable-এ রেখে এই ফোল্ডার থেকে চালান:

```bash
node scripts/set-admin-claim.cjs FIREBASE_AUTH_UID
```

Admin access বাতিল করতে:

```bash
node scripts/set-admin-claim.cjs FIREBASE_AUTH_UID --revoke
```

কোনো UID অনুমান করে ব্যবহার করবেন না। Claim পরিবর্তনের পর সংশ্লিষ্ট ব্যবহারকারীকে sign out করে আবার sign in করতে হবে।

## Firestore collections
- `users/{uid}`
- `usernames/{username}`
- `posts/{postId}`
- `likes/{postId_uid}`
- `comments/{commentId}`
- `messages/{messageId}`
- `notifications/{notificationId}`

## সীমাবদ্ধতা ও যাচাই
- এই কোডে Cloudinary upload এখনো যুক্ত হয়নি; পোস্টের ছবির URL বা বর্তমান browser-side image preview ব্যবহার হয়। বড় image data URL Firestore document limit অতিক্রম করতে পারে।
- Follow/follower relationship sync, report moderation workflow, admin actions এবং real WebRTC calling এখনো production-ready নয়।
- Firebase project-এ deploy বা live integration test করা হয়নি। JavaScript syntax check করা হয়েছে; Firestore Rules Firebase Console/Emulator-এ deploy করে যাচাই করতে হবে।
- Firebase web config browser-এ ব্যবহারের জন্য; Firestore Rules-ই ডেটা সুরক্ষার মূল স্তর।
