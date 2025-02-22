import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

export const metadata: Metadata = {
  title: "CF Architects | Residential Architects in Johannesburg",
  description:
    "CF Architects is a dynamic residential architect studio based in Bryanston, Sandton. Committed to contemporary residential design in Johannesburg with a hands-on touch.",
  openGraph: {
    title: "CF Architects | Residential Architects in Johannesburg",
    description:
      "CF Architects is a dynamic residential architect studio based in Bryanston, Sandton. Committed to contemporary residential design in Johannesburg with a hands-on touch.",
    url: "https://cfarchitecture.co.za",
    images: [
      {
        url: "https://cfarchitecutre.co.za/icon.png",
        alt: "og:image image for CF Architects.",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className={`${montserrat.variable}  antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
