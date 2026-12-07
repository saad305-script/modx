import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AI HUB — أدوات الذكاء الاصطناعي", description: "دليل أدوات الذكاء الاصطناعي وروابطها وشروحاتها" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
