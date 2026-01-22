import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Locate Your Property",
  description: "Your Trusted Property Concierge in India",

  icons: {
    icon: "/images/propertylogo.png",
    shortcut: "/images/propertylogo.png",
    apple: "/images/propertylogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
