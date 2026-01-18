import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DBNAME;

if (!uri || !dbName) throw new Error("MongoDB env vars missing");

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, {
      serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
    });
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export const collections = {
  USERS: "users",
  PROPERTIES: "properties",
};

export async function dbConnect(collectionName) {
  try {
    const client = await clientPromise;
    return client.db(dbName).collection(collectionName);
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    throw new Error("Database connection failed");
  }
}
