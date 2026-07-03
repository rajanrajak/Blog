import type { AIPlatform } from "@prisma/client";

export type PlatformSlug = "chatgpt" | "claude" | "copilot" | "cursor";

export interface PlatformConfig {
  enum: AIPlatform;
  slug: PlatformSlug;
  icon: string;
  name: string;
  shortDescription: string;
  helperMessage: string;
  apiKeyEnv: string;
}

export const PLATFORMS: PlatformConfig[] = [
  {
    enum: "CHATGPT",
    slug: "chatgpt",
    icon: "🤖",
    name: "ChatGPT",
    shortDescription: "Best for conversations and content creation",
    helperMessage: "You are creating a prompt optimized for ChatGPT.",
    apiKeyEnv: "OPENAI_API_KEY",
  },
  {
    enum: "CLAUDE",
    slug: "claude",
    icon: "🧠",
    name: "Claude",
    shortDescription: "Best for long documents and reasoning",
    helperMessage: "You are creating a prompt optimized for Claude.",
    apiKeyEnv: "ANTHROPIC_API_KEY",
  },
  {
    enum: "COPILOT",
    slug: "copilot",
    icon: "💻",
    name: "GitHub Copilot",
    shortDescription: "Best for coding assistance",
    helperMessage: "You are creating a prompt optimized for GitHub Copilot.",
    apiKeyEnv: "GITHUB_COPILOT_API_KEY",
  },
  {
    enum: "CURSOR",
    slug: "cursor",
    icon: "⚡",
    name: "Cursor",
    shortDescription: "Best for AI-powered coding inside Cursor",
    helperMessage: "You are creating a prompt optimized for Cursor.",
    apiKeyEnv: "CURSOR_API_KEY",
  },
];

export const PLATFORM_MAP = Object.fromEntries(
  PLATFORMS.map((p) => [p.enum, p]),
) as Record<AIPlatform, PlatformConfig>;

export const PLATFORM_SLUG_MAP = Object.fromEntries(
  PLATFORMS.map((p) => [p.slug, p]),
) as Record<PlatformSlug, PlatformConfig>;

export function slugToPlatform(slug: string): AIPlatform | undefined {
  return PLATFORM_SLUG_MAP[slug as PlatformSlug]?.enum;
}

export function platformToSlug(platform: AIPlatform): PlatformSlug {
  return PLATFORM_MAP[platform].slug;
}
