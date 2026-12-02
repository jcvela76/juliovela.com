import React from "react";
import { ImageResponse } from "next/og";
import { isPortfolioPreviewAllowed } from "@/lib/portfolio-preview";
import { portfolioSeoContent } from "@/lib/portfolio-seo";

export function portfolioSocialImage(locale: string, page: string, surface: "draft" | "public") {
  const headers: Record<string, string> = surface === "draft" ? { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } : { "Cache-Control": "public, max-age=3600" };
  if ((surface === "draft" && !isPortfolioPreviewAllowed()) || (locale !== "es" && locale !== "en")) {
    return new Response(null, { status: 404, headers });
  }
  const content = portfolioSeoContent(locale, page === "home" ? undefined : page);
  if (!content) return new Response(null, { status: 404, headers });
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: 72, background: "#F5F6F7", color: "#1F2329", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 30 }}>
        <svg width="51" height="52" viewBox="0 0 30.331 30.5776" fill="none">
          <path d="M1.8839 15.2499L19.8206 2.69051L17.9367 0L0 12.5594L1.8839 15.2499Z" fill="#F2CCD1" />
          <path d="M7.13913 22.9137L25.0758 10.3543L23.1918 7.66382L5.25523 20.2232L7.13913 22.9137Z" fill="#E8A1A9" />
          <path d="M12.3944 30.5776L30.331 18.0182L28.447 15.3276L10.5104 27.8871L12.3944 30.5776Z" fill="#DB6E7B" />
        </svg>
        <span>JULIO VELA</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>{content.heading}</div>
        <div style={{ fontSize: 30, lineHeight: 1.4 }}>{content.description}</div>
      </div>
      <div style={{ display: "flex", fontSize: 20, color: "#2B2F36" }}>{surface === "public" ? "juliovela.com" : locale === "es" ? "BORRADOR LOCAL · NO PUBLICADO" : "LOCAL DRAFT · UNPUBLISHED"}</div>
    </div>,
    { width: 1200, height: 630, headers },
  );
}
