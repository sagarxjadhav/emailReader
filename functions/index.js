const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.track = functions.https.onRequest(async (req, res) => {
  const id = req.query.id;

  if (id) {
    try {
      await admin.firestore()
        .doc("messages/" + id)
        .update({
          read: true,
          readAt: admin.firestore.FieldValue.serverTimestamp(),
        });
    } catch (e) {}
  }

  const gif = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
    "base64"
  );
  res.set("Content-Type", "image/gif");
  res.set("Cache-Control", "no-store, no-cache");
  res.status(200).end(gif);
});