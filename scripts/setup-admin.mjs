import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { hash } from "bcryptjs";

const password = randomBytes(24).toString("base64url");
const digest = Buffer.from(await hash(password, 12)).toString("base64");
const config = [
  "ADMIN_EMAIL=badhonmojumder.cse@gmail.com",
  "ADMIN_PASSWORD_B64=" + digest,
  "ADMIN_SESSION_SECRET=" + randomBytes(40).toString("base64url"),
];
await writeFile(".env.local", config.join("\n") + "\n", { flag: "wx", mode: 0o600 });
console.log("Save your generated portfolio admin password in a password manager:", password);
