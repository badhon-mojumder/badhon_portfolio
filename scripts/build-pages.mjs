import { appendFileSync, cpSync, mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { resolve, join } from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const prefix = process.argv.includes("--project") ? "/badhon_portfolio" : "";
mkdirSync(".next", { recursive: true });
const stage = mkdtempSync(resolve(".next/pages-"));
for (const file of ["app", "features", "components", "public", "tsconfig.json", "package.json"]) {
  cpSync(file, join(stage, file), {
    recursive: true,
    filter: source => !["app/admin", "public/Badhon-Mojumder-CV.pdf"].some(path => resolve(source) === resolve(path)),
  });
}
// Only the public sign-in UI belongs in the static export.
mkdirSync(join(stage, "app/admin"));
for (const file of ["SignIn.tsx", "page.module.css"]) {
  cpSync(join("app/admin", file), join(stage, "app/admin", file));
}
writeFileSync(join(stage, "app/admin/page.tsx"), `import SignIn from "./SignIn";
export const metadata = {
  robots: { index: false, follow: false },
  title: "Portfolio admin | Badhon Mojumder",
};
export default function AdminPage() { return <SignIn />; }
`);
for (const route of ["robots", "sitemap"]) {
  appendFileSync(join(stage, "app", route + ".ts"), '\nexport const dynamic = "force-static";\n');
}
writeFileSync(join(stage, "next.config.mjs"), `export default {
  output: "export", basePath: "${prefix}", trailingSlash: true,
  experimental: { cpus: 2 },
  images: { unoptimized: true },
  turbopack: {
    root: ${JSON.stringify(root)},
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};`);
execFileSync(process.execPath, [resolve("node_modules/next/dist/bin/next"), "build"], {
  cwd: stage, stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_PAGES: prefix, SITE_URL: "https://badhon-mojumder.github.io" + prefix + "/" },
});
writeFileSync(join(stage, "out/.nojekyll"), "");
console.log(join(stage, "out"));
