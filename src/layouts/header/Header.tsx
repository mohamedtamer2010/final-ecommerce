"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { useSession } from "../../providers/SessionProvider";
import { useBasket } from "../../providers/BasketProvider";
import { useFavorites } from "../../providers/FavoritesProvider";
import BrandMark from "../../ui/BrandMark";
import TopStrip from "./TopStrip";
import SearchBox from "./SearchBox";
import MainLinks from "./MainLinks";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";

const Badge = ({ value, color }: any) =>
  value > 0 ? (
    <span className={`absolute -top-2 -right-3 min-w-[20px] h-[20px] px-1 rounded-full ${color} text-white text-[11px] font-bold flex items-center justify-center`}>{value}</span>
  ) : null;

const Header = () => {
  const { isAuthed, displayName, signOut } = useSession();
  const basket = useBasket();
  const favorites = useFavorites();
  const go = useNavigate();
  const [term, setTerm] = useState("");
  const [drawer, setDrawer] = useState(false);

  const runSearch = (e) => {
    e.preventDefault();
    const q = term.trim();
    go(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    setDrawer(false);
  };

  const leave = () => {
    signOut();
    basket.reset();
    go("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <TopStrip isAuthed={isAuthed} name={displayName} onSignOut={leave} />

      <div className="border-b border-gray-100 shadow-sm">
        <div className="shell h-[76px] flex items-center gap-6">
          <BrandMark />
          <SearchBox value={term} onChange={setTerm} onSubmit={runSearch} />
          <MainLinks />

          <div className="ml-auto flex items-center gap-4">
            <Link to="/contact" className="hidden xl:flex items-center gap-2">
              <span className="w-[38px] h-[38px] rounded-full bg-green-50 text-brand flex items-center justify-center"><i className="fa-solid fa-headset"></i></span>
              <span className="leading-[14px]">
                <span className="block text-[11px] text-gray-400">Support</span>
                <span className="block text-xs font-bold text-gray-700">24/7 Help</span>
              </span>
            </Link>
            <Link to="/wishlist" className="relative text-gray-600 hover:text-brand text-xl" title="Wishlist">
              <i className="fa-regular fa-heart"></i>
              <Badge value={favorites.ids.length} color="bg-red-500" />
            </Link>
            <Link to="/cart" className="relative text-gray-600 hover:text-brand text-xl" title="Cart">
              <i className="fa-solid fa-cart-shopping"></i>
              <Badge value={basket.count} color="bg-brand" />
            </Link>
            {isAuthed ? (
              <UserMenu name={displayName} onSignOut={leave} />
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">
                <i className="fa-regular fa-user"></i> Sign In
              </Link>
            )}
            <button onClick={() => setDrawer((v) => !v)} className="lg:hidden w-[40px] h-[40px] rounded-lg border border-gray-200 text-gray-700 cursor-pointer">
              <i className={`fa-solid ${drawer ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>
      </div>

      {drawer && (
        <MobileMenu
          isAuthed={isAuthed}
          onClose={() => setDrawer(false)}
          onSignOut={leave}
          search={<SearchBox mobile value={term} onChange={setTerm} onSubmit={runSearch} />}
        />
      )}
    </header>
  );
};

export default Header;
