"use client";

import { Link } from "@/lib/router";

const BrandMark = ({ dark = false }: any) => (
  <Link to="/" className="flex items-center gap-2 shrink-0">
    <i className="fa-solid fa-cart-shopping text-[26px] text-brand"></i>
    <span className={`text-[26px] font-bold tracking-tight ${dark ? "text-ink" : "text-gray-800"}`}>FreshCart</span>
  </Link>
);

export default BrandMark;
