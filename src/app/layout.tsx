import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalasham Sustainable Solutions | Empowering Sustainable Futures",
  description: "Kalasham Sustainable Solutions Pvt Ltd drives meaningful change through the 17 United Nations Sustainable Development Goals for people, planet, and prosperity.",
  keywords: "sustainability, SDG, sustainable development goals, Hyderabad, environment, climate action, Kalasham",
  authors: [{ name: "Kalasham Sustainable Solutions Pvt Ltd" }],
  openGraph: {
    title: "Kalasham Sustainable Solutions | Empowering Sustainable Futures",
    description: "Driving meaningful change through the 17 UN Sustainable Development Goals",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
