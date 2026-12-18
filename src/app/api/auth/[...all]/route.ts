import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// One file answers every /api/auth/* request (sign-in, sign-up, token, jwks, ...)
export const { GET, POST } = toNextJsHandler(auth);
