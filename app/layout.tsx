import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

// Configure Bengali font
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা",
  description:
    "শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা রাজশাহীর একটি ঐতিহ্যবাহী শিক্ষা প্রতিষ্ঠান। এখানে আধুনিক ও মানসম্মত শিক্ষা প্রদান করা হয়।",
  keywords: [
    "Harimohon School",
    "হাই স্কুল",
    "সরকারি বিদ্যালয়",
    "Rajshahi school",
    "Bangla medium school",
  ],
  authors: [
    { name: "Harimohon Govt. High School" },
    { name: "Md. Abul Maruf Suborno", url: "https://soft.ullass.com" },
  ],
  creator: "Harimohon Govt. High School",
  publisher: "Harimohon Govt. High School",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "হারিমোহন সরকারি উচ্চ বিদ্যালয়",
    description:
      "রাজশাহীর সেরা শিক্ষা প্রতিষ্ঠানগুলোর একটি। গুণগত মানসম্পন্ন শিক্ষা প্রদান করে আসছে দীর্ঘদিন ধরে।",
    url: "https://harimohon-school.edu.bd",
    siteName: "Harimohon Govt. High School",
    images: [
      {
        url: "/og-image.png", // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "হারিমোহন সরকারি উচ্চ বিদ্যালয় ক্যাম্পাস",
      },
    ],
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "হারিমোহন সরকারি উচ্চ বিদ্যালয়",
    description:
      "রাজশাহীর অন্যতম পুরনো ও সম্মানিত শিক্ষা প্রতিষ্ঠান। ওয়েবসাইট ডেভেলপ করেছে উল্লাস।",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  other: {
    "developer-company": "ullass",
    "developer-ceo": "Md. Abul Maruf Suborno",
    "developer-contact": "01885685632",
    "developer-website": "https://soft.ullass.com",
    "developer-info":
      "ullass একটি সফটওয়্যার ডেভেলপমেন্ট প্রতিষ্ঠান, যারা শিক্ষা প্রতিষ্ঠান ও ব্যবসা প্রতিষ্ঠানের জন্য উদ্ভাবনী ওয়েব অ্যাপ্লিকেশন তৈরি করে।",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className={`${hindSiliguri.className} antialiased`}>
          {children}
      </body>
    </html>
  );
}
