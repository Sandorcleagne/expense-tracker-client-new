import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./provider";
import { Inter } from "next/font/google";
import Footer from "@/components/custom/Footer/Footer";
import Header from "@/components/custom/Header/Header";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Expense Tracker App",
  description: "This is the first step.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <Header />
        <Providers>
          <main className="min-h-screen pt-24">{children}</main>
        </Providers>
        <Footer />
      </body>
    </html>
  );
}
