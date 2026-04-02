import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://youtetext.ai"),
  title: "YouText AI — Turn YouTube videos into premium content assets",
  description:
    "YouText AI transforms any YouTube video into high-quality summary, Telegram post and Shorts ideas in one minute.",
  openGraph: {
    title: "YouText AI",
    description: "Premium AI workspace for YouTube-to-content workflows.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
