import { Montserrat, Roboto } from "next/font/google";
import "./globals.css";
import PageLoader from '@/components/PageLoader';

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ['400', '500', '700'],
  subsets: ["latin"],
});

export const metadata = {
  title: "Poise Media & Co.",
  description: "Intentional Creative Services for Individuals and Businesses",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${roboto.variable}`}>
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
