import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { FloatingChat } from "@/components/floating-chat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PeerShare Shoolini",
  description: "Peer-to-peer rental marketplace for Shoolini University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <FloatingChat />
      </body>
    </html>
  );
}