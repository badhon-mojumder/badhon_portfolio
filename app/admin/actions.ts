"use server";

import { compare } from "bcryptjs";
import { redirect } from "next/navigation";
import { session } from "./session";

let attempts = 0;
let resetAt = 0;

export async function login(_: string, form: FormData) {
  const auth = await session();
  if (!auth) return "setup";
  const now = Date.now();
  if (now >= resetAt) {
    resetAt = now + 60000;
    attempts = 0;
  }
  if (++attempts > 10) return "wait";
  const email = String(form.get("email")).trim().toLowerCase();
  const password = String(form.get("password"));
  const hash = Buffer.from(process.env.ADMIN_PASSWORD_B64!, "base64").toString();
  if (Buffer.byteLength(password) > 72 || !(await compare(password, hash)) ||
      email !== process.env.ADMIN_EMAIL!.toLowerCase()) return "invalid";
  auth.owner = process.env.ADMIN_EMAIL;
  await auth.save();
  redirect("/admin");
}

export async function logout() {
  (await session())?.destroy();
  redirect("/admin");
}
