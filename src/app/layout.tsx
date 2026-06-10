import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./ThemeProvider";
import AlertBar from "@/components/AlertBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Prime Rides | Dubai's Trusted Luxury Pre-Owned Car Dealership",
  description:
    "Prime Rides Cars Trading LLC - Hand-picked quality cars in Dubai. Seamless loan processing, transparent dealings, and 5.0 ★★★★★ service. Browse our premium inventory of luxury pre-owned vehicles.",
  keywords: [
    "Prime Rides",
    "used cars Dubai",
    "luxury cars Dubai",
    "car dealership Al Qusais",
    "pre-owned cars UAE",
    "auto loan Dubai",
    "car financing UAE",
    "GCC spec cars",
  ],
  openGraph: {
    title: "Prime Rides | Dubai's Trusted Luxury Pre-Owned Car Dealership",
    description:
      "Hand-picked quality cars. Seamless loan processing. Transparent dealings. 5.0 ★★★★★ rated.",
    type: "website",
    locale: "en_AE",
    siteName: "Prime Rides Cars Trading LLC",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* JSON-LD Schema - AutomotiveBusiness / AutoDealer */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoDealer",
              legalName: "Prime Rides Cars Trading LLC",
              name: "Prime Rides Cars Trading LLC",
              description:
                "Premium pre-owned luxury car dealership in Al Qusais Industrial First, Dubai. Specializing in GCC spec vehicles with end-to-end loan assistance.",
              url: "https://primerides.ae",
              telephone: "+971585040890",
              email: "info@primerides.ae",
              image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Al Qusais Industrial First",
                addressLocality: "Dubai",
                addressCountry: "AE",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"],
                  opens: "09:00",
                  closes: "21:30",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Friday",
                  opens: "14:00",
                  closes: "21:30",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "47",
                bestRating: "5",
                worstRating: "1",
              },
              priceRange: "AED 100,000 - AED 1,500,000",
              areaServed: {
                "@type": "City",
                name: "Dubai",
              },
              hasMap: "https://maps.google.com/?q=Prime+Rides+Al+Qusais+Industrial+First+Dubai",
              sameAs: [
                "https://wa.me/971585040890",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#141313] text-[#212529] dark:text-[#e5e2e1] antialiased transition-colors duration-300">
        <ThemeProvider>
          <AlertBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
