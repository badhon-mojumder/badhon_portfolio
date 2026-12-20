import "server-only";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

export async function session() {
  const jar = await cookies();
  const password = process.env.ADMIN_SESSION_SECRET;
  if (!password || password.length < 32 || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD_B64) return null;
  return getIronSession<{ owner?: string }>(jar, {
    password, cookieName: "portfolio-owner", ttl: 3600,
    cookieOptions: { path: "/admin", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" },
  });
}
