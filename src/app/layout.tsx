import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";
import "./globals.css";
import { TaskProvider } from "@/context/Context";
import { ThemeProvider } from "@/context/ThemeContext";

const exo2 = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "A simple and efficient todo application to manage your tasks effectively.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${exo2.variable} antialiased`} >
        <ThemeProvider>
          <TaskProvider>
            {children}
          </TaskProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
