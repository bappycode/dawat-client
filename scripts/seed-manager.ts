// Creates a catering manager account that can sign in. Run it with: npm run seed:manager
// Safe to run again: it never creates a second account and never changes an existing password.
// (Until the admin screens exist in Spec 06, this is the only way to make a manager.)
import { MongoClient } from "mongodb";
import { auth } from "../src/lib/auth";

const { MANAGER_NAME, MANAGER_EMAIL, MANAGER_PASSWORD, MONGODB_URI } = process.env;

const seedManager = async () => {
  if (!MANAGER_NAME || !MANAGER_EMAIL || !MANAGER_PASSWORD || !MONGODB_URI) {
    throw new Error("Set MANAGER_NAME, MANAGER_EMAIL, MANAGER_PASSWORD and MONGODB_URI in web/.env.local first");
  }

  const email = MANAGER_EMAIL.toLowerCase(); // Better Auth stores emails in lowercase
  const client = new MongoClient(MONGODB_URI);

  try {
    const users = client.db().collection("user");

    // Step 1: create the account the normal way, so Better Auth hashes the password.
    // If the email already belongs to someone (for example a customer), we promote that account instead.
    const existingUser = await users.findOne({ email });
    if (existingUser?.role === "admin") {
      // Never turn an admin into a manager by accident
      throw new Error(`${email} is an admin account. Use a different email for the manager.`);
    }
    if (existingUser) {
      console.log(`Account ${email} already exists, its password is left alone.`);
    } else {
      await auth.api.signUpEmail({ body: { name: MANAGER_NAME, email, password: MANAGER_PASSWORD } });
      console.log(`Account ${email} created.`);
    }

    // Step 2: make it a manager. The sign-up form can never do this (role is input: false),
    // so we write it straight into the database.
    const result = await users.updateOne({ email }, { $set: { role: "manager", status: "active" } });
    console.log(result.modifiedCount ? "Role set to manager." : "Role was already manager, nothing to change.");
    console.log("The manager fills in the business profile after signing in (Profile page).");
  } finally {
    await client.close();
  }
};

seedManager()
  .then(() => process.exit(0)) // auth.ts keeps its own database connection open, so exit explicitly
  .catch((error) => {
    console.error("Seeding failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
