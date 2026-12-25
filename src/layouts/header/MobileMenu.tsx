"use client";

import { NavLink } from "@/lib/router";

const common = [
  ["Home", "/"],
  ["Shop", "/products"],
  ["Categories", "/categories"],
  ["Brands", "/brands"],
  ["Wishlist", "/wishlist"],
  ["Cart", "/cart"],
];
const member = [["My Orders", "/allorders"], ["My Account", "/account"]];
const visitor = [["Sign In", "/login"], ["Sign Up", "/register"]];

const MobileMenu = ({ isAuthed, search, onClose, onSignOut }: any) => (
  <div className="lg:hidden border-b border-gray-100 bg-white shadow-md">
    <div className="shell py-4 flex flex-col gap-3">
      {search}
      {[...common, ...(isAuthed ? member : visitor)].map(([text, to]) => (
        <NavLink
          key={text}
          to={to}
          end={to === "/"}
          onClick={onClose}
          className={({ isActive }) => `py-2 px-3 rounded-lg text-sm font-medium ${isActive ? "bg-green-50 text-brand" : "text-gray-700"}`}
        >
          {text}
        </NavLink>
      ))}
      {isAuthed && (
        <button onClick={onSignOut} className="text-left py-2 px-3 rounded-lg text-sm font-medium text-red-500 cursor-pointer">Sign Out</button>
      )}
    </div>
  </div>
);

export default MobileMenu;
