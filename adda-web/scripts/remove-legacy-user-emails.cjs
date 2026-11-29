const { applicationDefault, initializeApp } = require("firebase-admin/app");
const { FieldValue, getFirestore } = require("firebase-admin/firestore");

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  throw new Error("GOOGLE_APPLICATION_CREDENTIALS must point to a service-account JSON file.");
}

initializeApp({
  credential: applicationDefault(),
  projectId: "adda-social-bab85"
});

async function main() {
  const db = getFirestore();
  const snapshot = await db.collection("users").get();
  const legacyDocs = snapshot.docs.filter((doc) =>
    Object.prototype.hasOwnProperty.call(doc.data(), "email")
  );

  let removed = 0;
  for (let offset = 0; offset < legacyDocs.length; offset += 450) {
    const batch = db.batch();
    const group = legacyDocs.slice(offset, offset + 450);
    group.forEach((doc) => {
      batch.update(doc.ref, { email: FieldValue.delete() });
    });
    await batch.commit();
    removed += group.length;
  }

  console.log(`Scanned ${snapshot.size} user documents; removed legacy email fields from ${removed} documents.`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
