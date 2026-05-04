import { env } from "bun"

export const TOKEN = env.TOKEN!
export const DEV_ID = +env.DEV_ID!
export const MONGODB_URL = env.MONGODB_URL!
export const IS_PROD = env.DEV_MODE === 'prod'
export const CHANNEL_ID = env.CHANNEL_ID ? +env.CHANNEL_ID : undefined