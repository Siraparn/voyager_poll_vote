import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Online Voting App - VotePoll",
  description: "Create and share polls with QR codes for easy voting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <a href="/" className="flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">VotePoll</h1>
              </a>
              <nav className="flex gap-4">
                <a href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Home
                </a>
              </nav>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <p className="text-center text-gray-600 text-sm">
              Built with Next.js - Free online voting platform
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
