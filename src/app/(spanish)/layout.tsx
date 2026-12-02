import React from "react";
import SiteDocument from "@/components/site-document";
export { metadata } from "@/components/site-document";

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
