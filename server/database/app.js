const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { MongoClient } = require('mongodb');

const app = express();
const dealerships = require('./data/dealerships.json').dealerships;
const seedReviews = require('./data/reviews.json').reviews;
const localFile = process.env.REVIEWS_FILE || path.join(__dirname, 'data/local-reviews.json');
const port = Number(process.env.PORT || 3030);
let mongo;

app.use(express.json({ limit: '32kb' }));

function publicRecord({ _id, ...record }) {
  return record;
}

async function allDealers(state) {
  const filter = state ? { state } : {};
  if (mongo) return (await mongo.collection('dealers').find(filter).sort({ id: 1 }).toArray()).map(publicRecord);
  return dealerships.filter((record) => !state || record.state === state);
}

async function reviewsFor(dealer) {
  if (mongo) {
    const filter = dealer ? { dealership: dealer } : {};
    const rows = await mongo.collection('reviews').find(filter).sort({ created: -1, id: 1 }).toArray();
    return rows.map(publicRecord);
  }
  const local = fs.existsSync(localFile) ? JSON.parse(fs.readFileSync(localFile, 'utf8')) : [];
  return [...local, ...seedReviews].filter((review) => !dealer || review.dealership === dealer);
}

app.get('/', (_req, res) => res.json({ service: 'dealerships' }));
app.get('/fetchDealers', async (_req, res) => res.json(await allDealers()));
app.get('/fetchDealers/:state', async (req, res) => {
  const state = dealerships.find((dealer) =>
    dealer.state.toLowerCase() === req.params.state.toLowerCase() ||
    dealer.st.toLowerCase() === req.params.state.toLowerCase()
  )?.state;
  res.json(state ? await allDealers(state) : []);
});
app.get('/fetchDealer/:id', async (req, res) => {
  const id = Number(req.params.id);
  const record = mongo
    ? await mongo.collection('dealers').findOne({ id })
    : dealerships.find((dealer) => dealer.id === id);
  if (!record) return res.status(404).json({ error: 'Dealer not found.' });
  return res.json(publicRecord(record));
});
app.get('/fetchReviews', async (_req, res) => res.json(await reviewsFor()));
app.get('/fetchReviews/dealer/:id', async (req, res) => res.json(await reviewsFor(Number(req.params.id) || -1)));

app.post('/insert_review', async (req, res) => {
  const { dealership, name, review, purchase, purchase_date, car_make, car_model, car_year, sentiment } = req.body || {};
  if (!dealerships.some(({ id }) => id === dealership) || typeof name !== 'string' ||
      typeof review !== 'string' || !review.trim() || review.length > 2000 || typeof purchase !== 'boolean') {
    return res.status(400).json({ error: 'A valid dealer and review are required.' });
  }
  const newReview = {
    id: randomUUID(), dealership, name, review: review.trim(), purchase, purchase_date,
    car_make, car_model, car_year, sentiment, created: new Date().toISOString(),
  };
  if (mongo) {
    await mongo.collection('reviews').insertOne({ ...newReview });
  } else {
    const local = fs.existsSync(localFile) ? JSON.parse(fs.readFileSync(localFile, 'utf8')) : [];
    fs.writeFileSync(localFile + '.tmp', JSON.stringify([newReview, ...local], null, 2));
    fs.renameSync(localFile + '.tmp', localFile);
  }
  return res.status(201).json(newReview);
});

app.use((error, _req, res, _next) => {
  console.error(error.message);
  const status = error.status >= 400 && error.status < 500 ? error.status : 503;
  res.status(status).json({ error: status === 503 ? 'Dealership storage is unavailable.' : 'Invalid request.' });
});

async function start() {
  if (process.env.MONGO_URL) {
    const client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
    mongo = client.db('dealershipsDB');
    for (const [collection, records] of [['dealers', dealerships], ['reviews', seedReviews]]) {
      await mongo.collection(collection).createIndex({ id: 1 }, { unique: true });
      await mongo.collection(collection).bulkWrite(records.map((record) => ({
        updateOne: { filter: { id: record.id }, update: { $setOnInsert: record }, upsert: true },
      })));
    }
  }
  app.listen(port, process.env.HOST || '127.0.0.1', () => {
    console.log(`Dealership API listening on port ${port} (${mongo ? 'MongoDB' : 'local JSON mode'})`);
  });
}

start().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
