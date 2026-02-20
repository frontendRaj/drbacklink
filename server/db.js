import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('Missing MONGODB_URI in environment variables.');
}

const client = new MongoClient(uri, {
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true,
  },
});

let database;

export async function getDb() {
  if (database) {
    return database;
  }

  await client.connect();
  database = client.db(process.env.MONGODB_DB || 'drbacklink');
  return database;
}

export async function closeDb() {
  await client.close();
}
