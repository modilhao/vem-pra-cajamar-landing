import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vem Pra Cajamar — Hub digital premium",
  description:
    "Hub digital premium que conecta oportunidades imobiliárias de alto padrão em Cajamar para empresas e pessoas físicas.",
  metadataBase: new URL("https://vempracajamar.com.br"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: { url: "/logo.png", sizes: "180x180", type: "image/png" }
  },
  openGraph: {
    title: "Vem Pra Cajamar",
    description:
      "Hub digital premium que conecta oportunidades imobiliárias de alto padrão em Cajamar.",
    url: "https://vempracajamar.com.br",
    siteName: "Vem Pra Cajamar",
    images: [
      {
        url: "/Prologis-Cajamar-III-aerials.jpg",
        width: 1200,
        height: 630,
        alt: "Vem Pra Cajamar",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#003366",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        {/* GA4 (carrega apenas se NEXT_PUBLIC_GA_ID estiver definido) */}
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);} 
                gtag('js', new Date());
                gtag('config', '${GA_ID}', { send_page_view: true });
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
