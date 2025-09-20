import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Feast Restaurant",
  description: "Elegant dining experience with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100">
        <header className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-yellow-400 flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-bold">👑 Royal Feast</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/about" className="hover:text-white">About</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-blue-950 text-center text-yellow-400 mt-8">
          © 2025 Royal Feast | Luxury Dining Experience
        </footer>
      </body>
    </html>
  );
}
