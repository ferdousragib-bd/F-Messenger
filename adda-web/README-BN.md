# Adda Social — Firebase Phase 1

এই প্যাকেজে Adda HTML-এর ওপর Firebase Email/Password Authentication, Firestore profile loading, password reset এবং custom-claim-ভিত্তিক Admin পরিচয় যাচাই যুক্ত করার প্রাথমিক সংযোগ রয়েছে। Firebase project: `adda-social-bab85`.

## গুরুত্বপূর্ণ সীমাবদ্ধতা
Posts, Likes, Comments, Messages, Notifications, Reports, media upload, WebRTC এবং admin moderation-এর সম্পূর্ণ real-time Firestore সংযোগ এখনো করা হয়নি। তাই এটি production-ready সম্পূর্ণ social network নয়।

## সেটআপ
Firebase Console-এ `adda-social-bab85` নির্বাচন করুন। Authentication-এ Email/Password চালু রাখুন। Firestore Rules প্রকাশ করুন। Hosting আলাদাভাবে `adda-social-bab85` project-এ deploy করুন। Root F-Messenger config overwrite করবেন না।

Admin custom claim trusted Firebase Admin SDK environment থেকে project owner সেট করবেন। Service-account key বা password কাউকে দেবেন না.

এটি static code preparation; Firebase-এ deploy বা live test করা হয়নি।