import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Snehabandh Events",
  description: "Indian Wedding & Event Planning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#f5f0e6] text-foreground flex justify-center`}
      >
        <div className="w-full max-w-md min-h-screen flex flex-col bg-background shadow-2xl relative overflow-x-hidden border-x border-black/5">
          {children}
        </div>
      </body>
    </html>
  );
}

