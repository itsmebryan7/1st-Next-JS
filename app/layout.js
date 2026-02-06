import Header from "./_components/header";
import "@/app/globals.css";

export const metadata = {
  title: {
    default: "My Next JS",
    template: "%s | My Next JS",
  }, 
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <div className="max-w-5xl mx-auto mt-20 p-20 text-center text-gray-600">
          © 2026 YourCompany. All rights reserved. Built with Next.js and TailwindCSS to deliver fast, responsive, and modern web experiences. Designed for developers who value performance, simplicity, and clean design.
        </div>
      </body>
    </html>
  );
}
