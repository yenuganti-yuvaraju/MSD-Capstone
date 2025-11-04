const mongoose = require('mongoose');
require('dotenv').config({ path: __dirname + '/../.env' });
const District = require('../src/models/District');
const Attraction = require('../src/models/Attraction');
const fs = require('fs');
const path = require('path');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ap_tourism';

async function run() {
  await mongoose.connect(mongoUri);
  console.log('Connected');

  // Load data from JSON
  const dataPath = path.join(__dirname, 'data', 'attractions.json');
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const { districts: districtsInput = [], attractions: attractionsInput = [] } = JSON.parse(raw);

  // Reset collections
  await District.deleteMany({});
  await Attraction.deleteMany({});

  // Insert districts with covers
  const districtDocs = await District.insertMany(
    districtsInput.map(d => ({
      name: d.name,
      description: d.description || `${d.name} district – attractions and cultural highlights.`,
      coverImageUrl: d.coverImageUrl || '',
    }))
  );

  const byName = Object.fromEntries(districtDocs.map(d => [d.name, d]));

  // Validate at least 10 per district (log warnings only)
  const counts = {};
  for (const a of attractionsInput) {
    counts[a.districtName] = (counts[a.districtName] || 0) + 1;
  }
  Object.entries(counts).forEach(([name, c]) => {
    if (c < 10) console.warn(`Warning: district ${name} has only ${c} attractions (<10)`);
  });

  // Insert attractions
  const attractions = attractionsInput
    .map(a => ({
      name: a.name,
      district: byName[a.districtName]?._id,
      description: a.description || '',
      imageUrl: a.imageUrl || '',
      mapUrl: a.mapUrl || '',
      budgetMin: a.budgetMin ?? 0,
      budgetMax: a.budgetMax ?? 0,
      avgRating: a.avgRating ?? 0,
    }))
    .filter(a => a.district);

  await Attraction.insertMany(attractions);

  console.log('Seeded');
  await mongoose.disconnect();
}

run().catch((e) => { console.error(e); process.exit(1); });


