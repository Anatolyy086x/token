import { appConfig } from "@/app.config";
import { ThemeProvider } from "@/components/theme";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  title: "coin.meth.[sh/sol]",
  description: `${appConfig.coin.name} | ${appConfig.coin.ticker}`,
  icons: {
    icon: [
      { url: "/api/icon?theme=light", media: "(prefers-color-scheme: light)" },
      { url: "/api/icon?theme=dark", media: "(prefers-color-scheme: dark)" },
      { url: "/api/icon?theme=light" }, // fallback
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { userId } = await auth();
  return (
    <ClerkProvider>
      <html lang="ru" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased font-mono`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Script src="/x.js" />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
