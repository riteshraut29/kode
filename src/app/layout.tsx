import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Career Companion",
  description: "Your AI career companion for college students.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Mobile-first: constrain to a phone-width column, centered on desktop. */}
        <div className="mx-auto flex min-h-screen max-w-md flex-col bg-slate-50">
          <main className="flex-1 px-4 pb-24 pt-5">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
