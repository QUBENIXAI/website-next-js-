import { MongoClient } from "mongodb";

declare global {
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/**
 * Returns a cached MongoDB client when `MONGODB_URI` is configured,
 * or `null` when running with local file storage only.
 */
export async function getMongoDb(dbName = "carrerpage") {
    const uri = process.env.MONGODB_URI?.trim();
    if (!uri) return null;

    if (!global._mongoClientPromise) {
        const client = new MongoClient(uri);
        global._mongoClientPromise = client.connect();
    }

    const client = await global._mongoClientPromise;
    return client.db(dbName);
}
