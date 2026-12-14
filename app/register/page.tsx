"use client";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <p>Loading...</p>;

  if (session) {
    return (
      <div>
        <p>Signed in as {session.user.email}</p>
        <button onClick={() => authClient.signOut()}>Sign out</button>
      </div>
    );
  }

  return (
    <button
      onClick={() =>
        authClient.signIn.social({ provider: "google", callbackURL: "/" })
      }
    >
      Continue with Google
    </button>
  );
}