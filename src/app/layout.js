import { Source_Sans_3 } from "next/font/google";
import "@/styles/home.css";
import Providers from "./providers";
import Header from "@/component/header";
import Footer from "@/component/footer";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata = {
  title: "Watch Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <body className={sourceSans.className} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Providers>
          <Header />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
