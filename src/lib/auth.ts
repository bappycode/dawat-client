import { betterAuth } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db(); // uses the database name in the connection string (Dawat-Co)

export const auth = betterAuth({
  // Passing `client` lets Better Auth use transactions (Atlas supports them)
  database: mongodbAdapter(db, { client }),

  // Runs before every auth call, also the server-side ones (getSession, getToken).
  // If a first connection ever fails, the driver keeps the closed connection and every query after it
  // fails with "Topology is closed". connect() opens a new one then, and does nothing when all is well.
  hooks: {
    before: createAuthMiddleware(async () => {
      await client.connect();
    }),
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true, // sign the user in right after registering
  },

  // "Continue with Google". Google must allow the redirect address
  // <BETTER_AUTH_URL>/api/auth/callback/google (set in the Google Cloud Console).
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      prompt: "select_account", // always let the person pick which Google account to use
    },
  },

  // The browser session cookie lasts 7 days. It renews while the user keeps using the site.
  session: {
    expiresIn: 60 * 60 * 24 * 7,
  },

  user: {
    additionalFields: {
      // `input: false` means a sign-up request can NOT set these fields.
      // Only our own server code (or an admin) can change them.
      role: {
        type: ["customer", "manager", "admin"],
        required: false,
        defaultValue: "customer",
        input: false,
      },
      status: {
        type: ["active", "suspended"],
        required: false,
        defaultValue: "active",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
      },
    },
  },

  plugins: [
    // Lets the browser ask for a short-lived JWT to send to the API.
    // The token only carries id and email. The API reads role and status from the database.
    jwt({
      jwt: {
        definePayload: ({ user }) => ({ id: user.id, email: user.email }),
      },
    }),
    nextCookies(), // keep this last
  ],
});
