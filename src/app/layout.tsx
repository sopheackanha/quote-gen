import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-poppins',
})


export const metadata: Metadata = {
  title: "Quote Generator",
  description: "A quote generator where you can get random gentle day lifting quotes anytime<3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins`}
      >
        <div className="min-h-screen bg-custom-gradient animated-gradient-shift flex items-center justify-center p-5 overflow-x-hidden">
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-10">
          <div className="absolute w-20 h-20 bg-white opacity-5 rounded-full animate-float shape-1"></div>
          <div className="absolute w-30 h-30 bg-white opacity-10 rounded-full animate-float shape-2"></div>
          <div className="absolute w-15 h-15 bg-white opacity-10 rounded-full animate-float shape-3"></div>
          <div className="absolute w-25 h-25 bg-white opacity-10 rounded-full animate-float shape-4"></div>
          <div className="absolute w-24 h-24 bg-white opacity-10 rounded-full animate-float shape-5"></div>
        </div>
        {children}      
      </div>
      </body>
    </html>
  );
}
