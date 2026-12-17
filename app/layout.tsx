import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import { CartLink } from "@/components/cart-link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Kadai: everyday goods for the home", template: "%s | Kadai" },
  description:
    "Kadai is a small demo shop for brass, clay, cotton and pantry goods from South India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
            <Link href="/" className="py-2 text-xl font-bold text-accent">
              Kadai
            </Link>
            <nav aria-label="Main" className="flex items-center gap-1">
              <Link
                href="/#products"
                className="inline-flex h-11 items-center rounded-md px-3 font-medium hover:bg-accent-soft"
              >
                Products
              </Link>
              <CartLink />
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:py-14">
          {children}
        </main>
        <footer className="border-t border-line">
          <p className="mx-auto w-full max-w-6xl px-5 py-6 text-sm text-muted">
            Kadai is a demo shop. No payments are taken and no orders are shipped.
          </p>
        </footer>
      </body>
    </html>
  );
}
