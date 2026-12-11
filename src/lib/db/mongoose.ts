import "server-only";
import mongoose from "mongoose";

/** Single cached Mongoose connection (survives dev hot reloads and warm serverless invocations). */
const globalForMongoose = globalThis as unknown as { _mongoose?: Promise<typeof mongoose> };

export function connectDb(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  globalForMongoose._mongoose ??= mongoose.connect(uri, { bufferCommands: false }).catch((err) => {
    globalForMongoose._mongoose = undefined;
    throw err;
  });
  return globalForMongoose._mongoose;
}

export const isDbConfigured = () => Boolean(process.env.MONGODB_URI);
