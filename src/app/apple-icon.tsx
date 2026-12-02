import React from "react";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(<div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#F5F6F7" }}>
    <svg width="114" height="115" viewBox="0 0 30.331 30.5776" fill="none">
      <path d="M1.8839 15.2499L19.8206 2.69051L17.9367 0L0 12.5594L1.8839 15.2499Z" fill="#F2CCD1" />
      <path d="M7.13913 22.9137L25.0758 10.3543L23.1918 7.66382L5.25523 20.2232L7.13913 22.9137Z" fill="#E8A1A9" />
      <path d="M12.3944 30.5776L30.331 18.0182L28.447 15.3276L10.5104 27.8871L12.3944 30.5776Z" fill="#DB6E7B" />
    </svg>
  </div>, size);
}
