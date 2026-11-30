const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  throw new Error("GOOGLE_APPLICATION_CREDENTIALS must point to a service-account JSON file.");
}

const uid = process.argv[2];
const revoke = process.argv[3] === "--revoke";
if (!uid || uid.startsWith("--")) {
  throw new Error("Usage: node scripts/set-admin-claim.cjs <FIREBASE_AUTH_UID> [--revoke]");
}

const app = initializeApp({
  credential: applicationDefault(),
  projectId: "adda-social-bab85"
});

async function main() {
  const auth = getAuth(app);
  const user = await auth.getUser(uid);
  const claims = { ...(user.customClaims || {}) };
  if (revoke) delete claims.admin;
  else claims.admin = true;
  await auth.setCustomUserClaims(uid, claims);
  console.log(revoke ? "Admin claim revoked for the requested UID." : "Admin claim granted to the requested UID.");
  console.log("The user must sign out and sign in again to refresh the ID token.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
