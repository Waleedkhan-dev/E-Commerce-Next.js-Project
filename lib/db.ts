import mongoose from 'mongoose';

const MONGO_URL = process.env.MONGO_URL as string;

if (!MONGO_URL) {
  throw new Error('Please define the MONGO_URL environment variable');
}

interface MongooseConnection {
  conn: mongoose.Connection | null;
  promise: Promise<mongoose.Connection> | null;
}

// Global variable to cache the database connection
declare global {
  var mongooseConnection: MongooseConnection | undefined;
}

let cached = global.mongooseConnection;

if (!cached) {
  cached = global.mongooseConnection = {
    conn: null,
    promise: null,
  };
}

export const connectDB = async (): Promise<mongoose.Connection> => {
  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const options = {
      bufferCommands: false,
    };

    cached!.promise = mongoose.connect(MONGO_URL, options).then((mongoose) => {
      return mongoose.connection;
    });
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    throw e;
  }

  return cached!.conn;
};
