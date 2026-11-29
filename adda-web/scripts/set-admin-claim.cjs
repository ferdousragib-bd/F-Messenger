const admin = require("firebase-admin");

const uid = process.argv[2];
if (!uid || !/^[A-Za-z0-9_-]{20,128}$/.test(uid)) {
  throw new Error("Usage: node scripts/set-admin-claim.cjs <Firebase Auth UID>");
}
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  throw new Error("GOOGLE_APPLICATION_CREDENTIALS must point to a service-account JSON file.");
}

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  projectId: "adda-social-bab85"
});

async function main() {
  const user = await admin.auth().getUser(uid);
  await admin.auth().setCustomUserClaims(uid, {
    ...(user.customClaims || {}),
    admin: true
  });
  await admin.auth().revokeRefreshTokens(uid);
  console.log(`Admin claim granted to ${uid}. The user must sign out and sign in again.`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
