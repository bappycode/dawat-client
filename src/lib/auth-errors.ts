// Better Auth sends people back to /login?error=<code> when Google sign-in fails.
// We never show the raw code, only a message we wrote ourselves.
export const loginErrorMessage = (code?: string) => {
  if (!code) return null;

  if (code === "account_not_linked") {
    return "This email already has a password account. Please sign in with your email and password.";
  }
  if (code === "access_denied") {
    return "Google sign-in was cancelled.";
  }
  return "Google sign-in did not work. Please try again.";
};
