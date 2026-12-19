// Creates the admin account. Run it with: npm run seed:admin
// Safe to run again: it never creates a second account and never changes an existing password.
import { MongoClient } from "mongodb";
import { auth } from "../src/lib/auth";

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGODB_URI } = process.env;

const seedAdmin = async () => {
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || !MONGODB_URI) {
    throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD and MONGODB_URI in web/.env.local first");
  }

  const email = ADMIN_EMAIL.toLowerCase(); // Better Auth stores emails in lowercase
  const client = new MongoClient(MONGODB_URI);

  try {
    const users = client.db().collection("user");

    // Step 1: create the account the normal way, so Better Auth hashes the password
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      console.log(`Account ${email} already exists, its password is left alone.`);
    } else {
      await auth.api.signUpEmail({ body: { name: ADMIN_NAME, email, password: ADMIN_PASSWORD } });
      console.log(`Account ${email} created.`);
    }

    // Step 2: make it an admin. The sign-up form can never do this (role is input: false),
    // so we write it straight into the database.
    const result = await users.updateOne({ email }, { $set: { role: "admin", status: "active" } });
    console.log(result.modifiedCount ? "Role set to admin." : "Role was already admin, nothing to change.");
  } finally {
    await client.close();
  }
};

seedAdmin()
  .then(() => process.exit(0)) // auth.ts keeps its own database connection open, so exit explicitly
  .catch((error) => {
    console.error("Seeding failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
