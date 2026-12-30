import mongoose, { type Mongoose } from "mongoose";

declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  } | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (typeof MONGODB_URI !== "string" || !MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

const mongodbUri: string = MONGODB_URI;

const cached: {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
} = global.mongoose ?? { conn: null, promise: null };

global.mongoose ??= cached;

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10, // Maintain up to 10 socket connections for fast concurrency
    };

    cached.promise = mongoose.connect(mongodbUri, opts).then((connection) => {
      return connection;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;