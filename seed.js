import admin from 'firebase-admin';
import { createRequire } from 'module';
import { alumniData, eventData, jobData } from './src/data/mockData.js';

const require = createRequire(import.meta.url);
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://krmualumni-default-rtdb.firebaseio.com'
});

const db = admin.database();

async function seedDatabase() {
  console.log('Starting Firebase Realtime Database seed process...');

  try {
    // Seed Alumni
    console.log(`Seeding ${alumniData.length} Alumni...`);
    const alumniRef = db.ref('alumni');
    await alumniRef.set(
      alumniData.reduce((acc, a, idx) => {
        acc[`alumni_${idx}`] = a;
        return acc;
      }, {})
    );
    console.log(`✓ ${alumniData.length} Alumni seeded!`);

    // Seed Events
    console.log(`Seeding ${eventData.length} Events...`);
    const eventsRef = db.ref('events');
    await eventsRef.set(
      eventData.reduce((acc, e, idx) => {
        acc[`event_${idx}`] = e;
        return acc;
      }, {})
    );
    console.log(`✓ ${eventData.length} Events seeded!`);

    // Seed Jobs
    console.log(`Seeding ${jobData.length} Jobs...`);
    const jobsRef = db.ref('jobs');
    await jobsRef.set(
      jobData.reduce((acc, j, idx) => {
        acc[`job_${idx}`] = j;
        return acc;
      }, {})
    );
    console.log(`✓ ${jobData.length} Jobs seeded!`);

    console.log('\n✅ All data successfully pushed to Firebase Realtime Database!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
