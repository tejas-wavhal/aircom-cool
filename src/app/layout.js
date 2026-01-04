import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "700", "800"],
});

export const metadata = {
  metadataBase: new URL('https://aircomservices.com'),
  title: {
    default: "Aircom - Professional AC Repair & Maintenance Services",
    template: "%s | Aircom AC Services",
  },
  description: "Expert AC repair, installation, and maintenance services. Available 24/7 for emergency repairs. Certified technicians, competitive pricing, and quality guaranteed.",
  keywords: [
    "AC repair",
    "air conditioning service",
    "HVAC maintenance",
    "AC installation",
    "emergency AC repair",
    "air conditioner maintenance",
    "cooling system repair",
    "24/7 AC service",
  ],
  authors: [{ name: "Aircom Services" }],
  creator: "Aircom Services",
  publisher: "Aircom Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aircomservices.com",
    siteName: "Aircom AC Services",
    title: "Aircom - Professional AC Repair & Maintenance Services",
    description: "Expert AC repair, installation, and maintenance services. Available 24/7 for emergency repairs. Certified technicians, competitive pricing, and quality guaranteed.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aircom AC Services - Professional Air Conditioning Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aircom - Professional AC Repair & Maintenance Services",
    description: "Expert AC repair, installation, and maintenance services. Available 24/7 for emergency repairs.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // bing: "your-bing-verification-code",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://aircomservices.com/#organization",
        name: "Aircom Services",
        url: "https://aircomservices.com",
        logo: {
          "@type": "ImageObject",
          url: "https://aircomservices.com/logo.png",
        },
        sameAs: [
          // Add social media profiles when available
          // "https://www.facebook.com/aircomservices",
          // "https://twitter.com/aircomservices",
          // "https://www.linkedin.com/company/aircomservices",
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://aircomservices.com/#localbusiness",
        name: "Aircom AC Services",
        image: "https://aircomservices.com/og-image.jpg",
        "@id": "https://aircomservices.com",
        url: "https://aircomservices.com",
        telephone: "+1-XXX-XXX-XXXX",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Your Street Address",
          addressLocality: "City",
          addressRegion: "State",
          postalCode: "ZIP",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 0.0,
          longitude: 0.0,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "150",
        },
      },
      {
        "@type": "Service",
        serviceType: "AC Repair & Maintenance",
        provider: {
          "@id": "https://aircomservices.com/#organization",
        },
        areaServed: {
          "@type": "City",
          name: "Your Service Area",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AC Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AC Repair",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AC Installation",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AC Maintenance",
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
