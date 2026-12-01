import "./globals.css";
import images from "@/lib/generated-images.json";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.thisismaja.com"),
  title: "Maja — Hotel, Spa & Studio in Canggu, Bali",
  description:
    "A Mediterranean-inspired hideaway in Canggu for beautiful stays, restorative spa rituals and mindful movement.",
  alternates: { canonical: "/" },
  icons: { icon: "/images/maja-logo.svg" },
  openGraph: {
    title: "Maja — Hotel, Spa & Studio in Canggu",
    description: "Stay, restore and move at Maja’s Mediterranean-inspired Canggu hideaway.",
    type: "website",
    images: [{ url: images.hero.src, width: images.hero.width, height: images.hero.height }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#24201d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
