import { PLATFORMS } from "@/lib/platforms";

/** Read API key env vars — structured for future integration. No API calls yet. */
export function getPlatformApiKeys() {
  return PLATFORMS.map((platform) => ({
    platform: platform.enum,
    name: platform.name,
    envVar: platform.apiKeyEnv,
    configured: Boolean(process.env[platform.apiKeyEnv]),
  }));
}

export function getApiKeyForPlatform(envVar: string): string | undefined {
  return process.env[envVar];
}
