import mongoose, { type Mongoose } from 'mongoose';

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
  uri: string | null;
}

let cached = global.mongoose as MongooseCache | undefined;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null, uri: null };
}

async function connectDB(): Promise<Mongoose> {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error('Por favor define la variable de entorno MONGODB_URI');
  }

  if (cached!.uri && cached!.uri !== MONGODB_URI) {
    await mongoose.disconnect();
    cached!.conn = null;
    cached!.promise = null;
  }

  cached!.uri = MONGODB_URI;

  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    cached!.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cached!.conn = await cached!.promise;

  if (process.env.NODE_ENV === 'development' && mongoose.connection.db) {
    const collections = await mongoose.connection.db.listCollections().toArray();
    const userCollections = collections
      .map((c) => c.name)
      .filter((name) => name === 'user' || name === 'users');
    console.log(
      `[MongoDB] Conectado → base: "${mongoose.connection.name}", colecciones usuario: [${userCollections.join(', ') || 'ninguna'}]`
    );
  }

  return cached!.conn;
}

export default connectDB;
