import { headers } from "next/headers";
import { siteConfig } from "@/data/profile";

export async function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) return configuredUrl.replace(/\/$/, "");

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const forwardedProtocol = requestHeaders.get("x-forwarded-proto");

  if (host) {
    const protocol = forwardedProtocol ?? (host.includes("localhost") ? "http" : "https");
    return `${protocol}://${host}`;
  }

  return siteConfig.siteUrl;
}
