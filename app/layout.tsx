import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouText AI — Transform YouTube videos into ready content in minutes",
  description:
    "YouText AI turns YouTube videos into premium-ready summaries, Telegram posts, and Shorts ideas with an editorial workflow built for fast teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
