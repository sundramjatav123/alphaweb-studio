import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AlphaWeb Studio - Modern Web Development Agency",
  description: "Professional digital agency building high-performance websites and web applications using Next.js, React, and modern technologies.",
  keywords: "web development, Next.js, React, Tailwind CSS, full-stack development, UI/UX design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
