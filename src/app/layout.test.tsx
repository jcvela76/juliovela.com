import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Analytics } from "@vercel/analytics/next";
import RootLayout from "@/components/site-document";

afterEach(() => vi.unstubAllEnvs());

describe("root layout Analytics boundary", () => {
  it.each([
    { name: "local production build", node: "production", vercel: undefined, environment: undefined, enabled: false },
    { name: "local dev", node: "development", vercel: undefined, environment: undefined, enabled: false },
    { name: "environment label without a Vercel deployment", node: "production", vercel: undefined, environment: "production", enabled: false },
    { name: "Vercel local development", node: "development", vercel: "1", environment: "development", enabled: false },
    { name: "Vercel preview", node: "production", vercel: "1", environment: "preview", enabled: true },
    { name: "Vercel production", node: "production", vercel: "1", environment: "production", enabled: true },
    { name: "Vercel custom environment", node: "production", vercel: "1", environment: "staging", enabled: true },
  ])("preserves the correct behavior for $name", ({ node, vercel, environment, enabled }) => {
    vi.stubEnv("NODE_ENV", node);
    vi.stubEnv("VERCEL", vercel);
    vi.stubEnv("VERCEL_ENV", environment);

    // Inspect the server element tree without mounting the real analytics SDK or sending events.
    const page = <main>Existing page content</main>;
    const root = RootLayout({ children: page });
    const body = root.props.children;
    const [content, analytics] = body.props.children;
    expect(root.props.lang).toBe("en");
    expect(content).toBe(page);
    if (enabled) {
      expect(analytics.type).toBe(Analytics);
      expect(analytics.props).toEqual({});
    } else {
      expect(analytics).toBeNull();
    }
  });
});
