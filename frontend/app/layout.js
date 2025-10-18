// This file: frontend/app/layout.js
import { Inter } from "next/font/google";
import "./globals.css";

// --- 1. IMPORT YOUR AUTH PROVIDER ---
import { AuthProvider } from "../context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Visual Search Engine",
  description: "Find products by image",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* --- 2. WRAP YOUR APP WITH THE PROVIDER --- */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}