import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";

const rockybilly = localFont({
  src: "../../public/font/Rockybilly.ttf",
  variable: "--font-rockybilly",
});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Suman Mishra | Full Stack Developer & AI Specialist",
  description: "Portfolio of Suman Mishra, a Full Stack Developer specializing in Artificial Intelligence, Software Development, and Blockchain.",
  keywords: ["Suman Mishra", "Full Stack Developer", "Software Engineer", "AI Developer", "Web Development", "Blockchain", "Freelancer"],
  authors: [{ name: "Suman Mishra" }],
  creator: "Suman Mishra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sumanmishra.com", // Adjust this if you have a specific domain
    title: "Suman Mishra | Full Stack Developer",
    description: "Portfolio of Suman Mishra, a Full Stack Developer specializing in Artificial Intelligence, Software Development, and Blockchain.",
    siteName: "Suman Mishra Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suman Mishra | Full Stack Developer",
    description: "Portfolio of Suman Mishra, a Full Stack Developer specializing in Artificial Intelligence, Software Development, and Blockchain.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", geistSans.variable, geistMono.variable, rockybilly.variable, inter.variable, "font-sans")}
    >
   
      <body className="flex flex-col bg-[#0a0a0a] text-white overflow-x-clip">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
