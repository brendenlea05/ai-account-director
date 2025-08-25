import "./globals.css";
import React from "react";

export const metadata = {
  title: "Account Director AI",
  description: "Hosted, modern AI for Account Directors — no tokens, your own backend.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
