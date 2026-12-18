import { Source_Sans_3 } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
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

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sourceSans.variable}>
      {gtmId && (
        <GoogleTagManager gtmId={gtmId} gtmScriptUrl={siteUrl ? `${siteUrl.replace(/\/$/, "")}/metrics/` : undefined} />
      )}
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
