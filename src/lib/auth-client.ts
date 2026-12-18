import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import type { auth } from "@/lib/auth";

// The browser-side Better Auth client: signIn, signUp, signOut, useSession, token ...
export const authClient = createAuthClient({
  plugins: [
    jwtClient(), // adds authClient.token() to get the JWT for our API
    inferAdditionalFields<typeof auth>(), // so TypeScript knows about role, status and phone
  ],
});
