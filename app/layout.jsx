import { Anonymous_Pro } from "next/font/google";
import "./globals.css";

const anonymousPro = Anonymous_Pro({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-anonymous-pro",
  display: "swap",
});

export const metadata = {
  title: "OPENFORM LAB | Expansion Module",
  description: "Static expansion module archive layout for OPENFORM LAB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={anonymousPro.variable}>
      <body>{children}</body>
    </html>
  );
}
