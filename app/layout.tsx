import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Gantabya Travels | Connecting You to the World",
  description: "We are crafting unforgettable journeys and premium travel experiences. Something amazing is on the horizon. Stay tuned for the launch of Gantabya Travels!",
  keywords: "travel agency, tour packages, travel planning, booking, vacation, coming soon, Nepal tours, adventure travel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
