"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/router";

const entries = [
  { icon: "fa-user", text: "My Account", to: "/account" },
  { icon: "fa-box", text: "My Orders", to: "/allorders" },
  { icon: "fa-heart", text: "Wishlist", to: "/wishlist" },
  { icon: "fa-location-dot", text: "Addresses", to: "/account?tab=addresses" },
  { icon: "fa-lock", text: "Change Password", to: "/account?tab=password" },
];

const UserMenu = ({ name, onSignOut }: any) => {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const outside = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, []);

  return (
    <div className="relative hidden md:block" ref={box}>
      <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 bg-green-50 hover:bg-green-100 rounded-full pl-1 pr-3 py-1 cursor-pointer">
        <span className="w-[34px] h-[34px] rounded-full bg-brand text-white font-bold flex items-center justify-center uppercase">{name[0] ?? "U"}</span>
        <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-3 w-[220px] bg-white rounded-xl shadow-xl border border-gray-100 py-2">
          <div className="px-4 py-2 border-b border-gray-100 mb-1">
            <p className="text-sm font-bold text-gray-800 truncate">{name}</p>
            <p className="text-xs text-gray-400">Welcome back!</p>
          </div>
          {entries.map((entry) => (
            <Link key={entry.text} to={entry.to} onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-brand">
              <i className={`fa-solid ${entry.icon} w-[16px]`}></i> {entry.text}
            </Link>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 cursor-pointer"
          >
            <i className="fa-solid fa-arrow-right-from-bracket w-[16px]"></i> Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
