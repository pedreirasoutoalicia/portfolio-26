import type { Metadata } from "next";
import { Raleway, Karla, Poppins } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Alicia Pedreira Souto — Digital Product Designer",
  description:
    "Digital Product Designer based in A Coruña. 13+ years shaping products and visual identities for brands like Inditex, Edebé and Everis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${raleway.variable} ${karla.variable} ${poppins.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
