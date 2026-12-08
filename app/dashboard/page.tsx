import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  async function logout() {
    "use server";
    await auth.api.signOut({ headers: await headers() });
    redirect("/login");
  }

  return (
    <div>
      <p>Hello {session.user.name}</p>
      <p>Your ID is {session.user.id}</p>
      <form action={logout}>
        <button>Log out</button>
      </form>
    </div>
  );
}