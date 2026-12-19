"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api-client";
import { authFetch } from "@/lib/auth-fetch";

// What GET /me sends back (see users.service.ts in the API)
type Me = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

// One of three things is true at any time, so one state value says which
type State =
  | { phase: "loading" }
  | { phase: "error"; message: string }
  | { phase: "ready"; me: Me };

// Proves the whole chain: cookie -> token -> API checks it -> database.
// It shows the role and status exactly as the API sees them, not as the browser remembers them.
export const MeCard = () => {
  const [state, setState] = useState<State>({ phase: "loading" });

  useEffect(() => {
    let isCancelled = false; // stops a late reply from updating a page that has gone away

    authFetch<Me>("/me")
      .then((me) => {
        if (!isCancelled) setState({ phase: "ready", me });
      })
      .catch((error) => {
        const message = error instanceof ApiError ? error.message : "Something went wrong";
        if (!isCancelled) setState({ phase: "error", message });
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="w-full max-w-md rounded-panel border border-line bg-white p-6 text-left">
      <h2 className="text-sm font-medium text-muted-foreground">Signed in as (from the API)</h2>

      {state.phase === "loading" && <p className="mt-3 text-sm">Loading…</p>}

      {state.phase === "error" && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {state.message}
        </p>
      )}

      {state.phase === "ready" && (
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-muted-foreground">Name</dt>
          <dd>{state.me.name}</dd>
          <dt className="text-muted-foreground">Email</dt>
          <dd className="break-all">{state.me.email}</dd>
          <dt className="text-muted-foreground">Role</dt>
          <dd className="capitalize">{state.me.role}</dd>
          <dt className="text-muted-foreground">Status</dt>
          <dd className="capitalize">{state.me.status}</dd>
        </dl>
      )}
    </div>
  );
};
