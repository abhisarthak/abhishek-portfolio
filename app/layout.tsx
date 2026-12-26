import type { Metadata } from "next";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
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
    title: "Abhishek Kumar | Professional Portfolio",
    description:
      "Engineering intelligent solutions through mathematics, data and artificial intelligence.",
    type: "website",
    locale: "en_IN",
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
