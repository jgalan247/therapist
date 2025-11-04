import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Therapy Booking - Professional Counseling Services",
  description: "Book your therapy session online. Professional, confidential counseling services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Contact</h3>
                <p className="text-gray-400">Phone: +1 (555) 123-4567</p>
                <p className="text-gray-400">Email: contact@therapy.com</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Hours</h3>
                <p className="text-gray-400">Monday - Friday: 9AM - 6PM</p>
                <p className="text-gray-400">Saturday: 10AM - 4PM</p>
                <p className="text-gray-400">Sunday: Closed</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
                  <li><Link href="/booking" className="text-gray-400 hover:text-white">Book Appointment</Link></li>
                  <li><Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
                  <li><Link href="/admin" className="text-gray-400 hover:text-white">Admin</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} Therapy Booking. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
