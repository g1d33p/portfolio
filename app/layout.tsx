import "./globals.css";
import Navbar from "./components/Navbar"; // relative path = safest for now
import BackgroundFX from "./components/BackgroundFX";

import { name, origin } from "../lib/seo";

export const metadata = {
  metadataBase: new URL(origin),
  title: name,
  authors: [{ name, url: origin }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <BackgroundFX />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
