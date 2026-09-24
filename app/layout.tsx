import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Minus One — Gaming Zone & Cafe, Bhopal",
  description: "Book 8-ball pool tables, snooker, PS5, PS4 and private gaming room at Minus One Gaming Zone & Cafe, MP Nagar, Bhopal.",
  keywords: "gaming cafe bhopal, ps5 bhopal, pool table bhopal, snooker bhopal, minus one gaming",
  openGraph: {
    title: "Minus One Gaming Zone & Cafe",
    description: "MP Nagar's top gaming zone. Book pool tables, PS5, PS4 & private room online.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="beforeInteractive"/>
 
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#f0f0f0",
              border: "1px solid #2a2a2a",
              fontFamily: "Inter, sans-serif",
            },
            success: { iconTheme: { primary: "#c8f135", secondary: "#0a0a0a" } },
            error: { iconTheme: { primary: "#ff4444", secondary: "#0a0a0a" } },
          }}
        />
      </body>
    </html>
  );
}
