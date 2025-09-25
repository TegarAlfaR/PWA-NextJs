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

export const metadata = {
  title: "PWA TEST",
  description: "ini test pwa pada next js",
  manifest: "/manifest.json",
  themeColor: "#8936FF",
  icons: {
    icon: "/icons/icon-192x192.png", // favicon/icon default
    apple: "/icons/icon-192x192.png", // iOS support
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
