import type { NextConfig } from "next";

/**
 * Security headers applied to every response.
 *
 * Notes on CSP:
 * - 'unsafe-inline' is needed for Next.js inline hydration scripts and for the
 *   Cal.com embed (it injects inline runtime scripts on demand). Removing it
 *   requires nonces, which need a runtime — not viable for a fully static build.
 * - frame-ancestors 'none' prevents the site from being framed (clickjacking).
 * - frame-src lists the Cal.com origins that legitimately embed in our page.
 *
 * If you add analytics, a CMS, or another third-party, extend script-src /
 * connect-src / img-src accordingly. CSP violations show up immediately in the
 * Chrome DevTools console.
 */
const csp = [
  "default-src 'self'",
  // Next.js hydration + Cal embed JS. 'unsafe-inline' required by Next 16
  // static builds. 'unsafe-eval' required by Cal embed runtime.
  // Cal.eu shut down (Nov 2026); the account lives on cal.com now. embed.js and
  // the booking iframe are both served from app.cal.com. CSP checks redirect
  // targets, so list the final host, not cal.com.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.cal.com",
  // Tailwind v4 inlines a few style attributes; Google Fonts is the CSS host.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  // Webfont binaries.
  "font-src 'self' https://fonts.gstatic.com",
  // Cal.com avatars + future images. data: kept for inline SVG.
  "img-src 'self' data: https:",
  // The Cal.com booking modal renders an iframe from app.cal.com.
  "frame-src https://app.cal.com",
  // Network calls (Cal embed talks back to app.cal.com and api.cal.com).
  "connect-src 'self' https://app.cal.com https://api.cal.com",
  "form-action 'self'",
  // No one should be able to iframe THIS site — clickjacking defence.
  "frame-ancestors 'none'",
  "base-uri 'self'",
  // Force browsers to upgrade any accidental http:// subresource to https://.
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Belt-and-braces clickjacking defence for browsers that ignore CSP frame-ancestors.
  { key: "X-Frame-Options", value: "DENY" },
  // Block MIME-sniffing.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // HSTS — Vercel terminates TLS, so this is safe for production.
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  // Don't leak full URLs (with query strings) to cross-origin requests.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Lock down browser APIs the site doesn't need.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Cross-origin policy compatible with Cal.com modal popups.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["@calcom/embed-react"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
