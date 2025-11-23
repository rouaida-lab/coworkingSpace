// app/layout.tsx
import type { Metadata } from "next";
import { Epilogue } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"], 
  variable: "--font-epilogue",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Varspace",
  description: "Modern coworking spaces",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${epilogue.variable} font-epilogue antialiased`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              zIndex: 999999,
              minWidth: "320px",
              maxWidth: "480px",
              padding: "1rem 1.5rem",
              fontSize: "1.125rem",
              borderRadius: "0.75rem",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            },
            success: { style: { background: "#16a34a", color: "white" } },
            error: { style: { background: "#ef4444", color: "white" } },
          }}
        />
      </body>
    </html>
  );
}