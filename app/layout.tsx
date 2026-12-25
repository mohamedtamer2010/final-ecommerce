import { Suspense } from "react";
import type { Metadata } from "next";
import "@fontsource/exo/400.css";
import "@fontsource/exo/500.css";
import "@fontsource/exo/600.css";
import "@fontsource/exo/700.css";
import "@fontsource/exo/400-italic.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../src/styles/global.css";
import AppProviders from "../src/providers/AppProviders";
import RootLayout from "../src/layouts/RootLayout";

export const metadata: Metadata = {
  title: "FreshCart",
  icons: { icon: "/favicon.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <AppProviders>
            <RootLayout>{children}</RootLayout>
          </AppProviders>
        </Suspense>
      </body>
    </html>
  );
}
