import dotenv from "dotenv";

import ensureEnv from "@/helpers/errorEnv";

dotenv.config();

export const config = {
  PORT: process.env.PORT ? Number(process.env.PORT) : 5000,
  WEATHER_API_KEY: ensureEnv("WEATHER_API_KEY"),
} as const;
