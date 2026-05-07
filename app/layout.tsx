import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import ChatDock from "@/components/ChatDock";

export const metadata: Metadata = {
  title: "R&D&I Funding",
  description: "Discover, apply and manage Research, Development & Innovation funding.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-app text-fg antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <TopBar />
              <main className="flex-1 mesh-bg">{children}</main>
            </div>
          </div>
          <ChatDock />
        </ThemeProvider>
      </body>
    </html>
  );
}
