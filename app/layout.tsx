import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StandupSync — Async Standup Compiler for Remote Teams",
  description: "Compile async standup updates into digestible team summaries. Connect Slack or Discord and get AI-powered daily and weekly progress reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="35346894-8f3b-4df0-9274-e3ce750eb13a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
