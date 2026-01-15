import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simplilearn – Dallas Round Table",
  description: "Executive Roundtable on AI & Workforce Transformation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-satoshi antialiased">
        {children}
      </body>
    </html>
  );
}
