import type { MetadataRoute } from "next";

// Explicit allow-list for the major LLM crawlers in addition to the wildcard.
// Default rules already let everyone in; these entries are a positive signal
// ("we want to be discovered by AI assistants") and future-proof against any
// default-deny conventions that might emerge.
const LLM_CRAWLERS = [
  "GPTBot", // OpenAI training
  "ChatGPT-User", // OpenAI on-demand browsing
  "Google-Extended", // Google AI / Gemini
  "ClaudeBot", // Anthropic training
  "Claude-Web", // Anthropic on-demand browsing
  "PerplexityBot", // Perplexity
  "CCBot", // Common Crawl — feeds many models
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...LLM_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: "https://draperito.com/sitemap.xml",
    host: "https://draperito.com",
  };
}
