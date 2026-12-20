import { Suspense } from "react";
import { io } from "next/cache";
import { session } from "./session";
import { Dashboard } from "./Dashboard";
import { login } from "./actions";
import SignIn from "./SignIn";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Portfolio admin | Badhon Mojumder",
};

export default function AdminPage() {
  return <Suspense fallback={<main aria-busy="true" />}><OwnerArea /></Suspense>;
}

async function OwnerArea() {
  await io();
  const auth = await session();
  return auth?.owner && auth.owner === process.env.ADMIN_EMAIL ? <Dashboard /> : <SignIn loginAction={login} />;
}
