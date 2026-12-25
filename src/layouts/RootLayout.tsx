"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { useLocation } from "@/lib/router";
import { Toaster } from "react-hot-toast";
import Header from "./header/Header";
import SiteFooter from "./SiteFooter";

const toastSettings = {
  style: { fontFamily: "Exo, sans-serif", fontSize: "14px" },
  success: { iconTheme: { primary: "#16a34a", secondary: "#fff" } },
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <Toaster position="top-right" toastOptions={toastSettings} />
    </div>
  );
};

export default RootLayout;
