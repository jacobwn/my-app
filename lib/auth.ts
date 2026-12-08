import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  emailAndPassword: { enabled: true },
  trustedOrigins: [
    "https://www.jacobvn.com",
    "https://jacobvn.com",
    "https://*-jacobwn.vercel.app",
  ],
  plugins: [nextCookies()],
});