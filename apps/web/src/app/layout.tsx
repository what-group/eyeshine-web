import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Figtree } from "next/font/google";
import "@eyeshine/ui/globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bagel = Bagel_Fat_One({
  variable: "--font-bagel",
  subsets: ["latin"],
  weight: "400",
});

const description =
  "Reached? Look around once before you unpack. Eyeshine helps you check any hotel, hostel, PG or changing room for hidden cameras, trackers and microphones, with just your Android phone.";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  alternates: { canonical: "/" },
  title: "Eyeshine: is this room looking at you?",
  description,
  openGraph: {
    url: "/",
    title: "Is this room looking at you?",
    description,
    siteName: "Eyeshine",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${bagel.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
