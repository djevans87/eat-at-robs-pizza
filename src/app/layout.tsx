import {CartProvider} from "@/context/CartContext";


export const metadata = {
    title: "Rob's Pizza | eatrobspizza.com",
    description: "Hand-tossed pies, wings, and salads. Order online for pickup or delivery."
};

import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";


export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className="min-h-screen flex flex-col">
       <CartProvider>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
       </CartProvider>
        </body>
        </html>
    );
}
