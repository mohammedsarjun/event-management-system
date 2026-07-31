import "dotenv/config";
export const env = {
  PORT: Number(process.env.PORT),
  MONGODB_URI: process.env.MONGO_URI,
  FRONTEND_URL: process.env.FRONTEND_URL,
};
