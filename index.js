const {onCall} = require("firebase-functions/v2/https");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

exports.getSchoolName = onCall(async (request) => {
  console.log("➡️ getSchoolName function called");

  try {
    console.log("Fetching schooldetails collection...");

    const snapshot = await db.collection("schooldetails").get();

    if (snapshot.empty) {
      console.log("❌ No documents found in schooldetails collection");
      throw new Error("No school details found");
    }

    console.log(`📄 Total documents found: ${snapshot.size}`);

    const schools = [];

    snapshot.forEach((doc) => {
      const schoolName = doc.data().schoolName;
      console.log(`Found school: docId=${doc.id}, schoolName=${schoolName}`);

      schools.push({
        docId: doc.id,
        schoolName: schoolName,
      });
    });

    console.log("✅ Returning school data:", schools);
    return {schools};
  } catch (error) {
    console.error("🔥 Error in getSchoolName function:", error);
    throw new Error(error.message);
  }
});
