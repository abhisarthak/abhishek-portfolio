import type { Metadata } from "next";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://abhishek-portfolio-sepia.vercel.app"),
  title: {
    default:
      "Abhishek Kumar | Operations Research, Machine Learning & Applied AI",
    template: "%s | Abhishek Kumar",
  },

  description:
    "Professional portfolio of Abhishek Kumar, M.Tech student at IIT Kharagpur with experience in reliability engineering, quality engineering, machine learning, mathematical optimization and applied AI.",

  keywords: [
    "Abhishek Kumar",
    "IIT Kharagpur",
    "Operations Research",
    "Data Analytics",
    "Machine Learning",
    "Optimization",
    "Applied AI",
    "Reliability Engineering",
    "Quality Engineering",
  ],

  authors: [{ name: "Abhishek Kumar" }],

  openGraph: {
    title: "Abhishek Kumar | AI & Decision Intelligence",
    description:
      "Building intelligent systems through machine learning, mathematical optimization and applied AI.",
    type: "website",
    siteName: "Abhishek Kumar",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar | AI & Decision Intelligence",
    description:
      "From complex data to better decisions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
