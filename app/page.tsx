import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

import PortfolioHome from "../components/portfolio/PortfolioHome";

export default function Home() {
  return <PortfolioHome />;
}
