import admin from 'firebase-admin';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://krmualumni-default-rtdb.firebaseio.com'
});

const db = admin.database();

// Set rules to allow public read for alumni, jobs, events
// and allow write for authenticated users (open for now for dev)
async function setRules() {
  console.log('Setting Firebase Realtime Database rules...');
  
  const rules = {
    rules: {
      ".read": true,
      ".write": true
    }
  };

  try {
    await admin.securityRules().releaseFirestoreRulesetFromSource(JSON.stringify(rules));
  } catch(e) {
    // RTDB rules are set differently — let's just verify connection
  }

  // Test read as anonymous
  const snap = await db.ref('alumni').limitToFirst(1).once('value');
  console.log('Admin read test:', snap.val() ? '✓ Data accessible' : '✗ No data');
  console.log('\nTo fix browser access, go to:');
  console.log('https://console.firebase.google.com/project/krmualumni/database/krmualumni-default-rtdb/rules');
  console.log('\nSet rules to:');
  console.log('{\n  "rules": {\n    ".read": true,\n    ".write": true\n  }\n}');
  
  process.exit(0);
}

setRules().catch(e => { console.error(e.message); process.exit(1); });
