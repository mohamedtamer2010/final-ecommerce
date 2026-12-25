"use client";

import { Link } from "@/lib/router";

const item = "flex items-center gap-2";

const TopStrip = ({ isAuthed, name, onSignOut }: any) => (
  <div className="hidden md:block border-b border-gray-100 text-xs text-gray-600">
    <div className="shell h-[38px] flex items-center justify-between">
      <div className="flex items-center gap-6">
        <span className={item}><i className="fa-solid fa-truck text-brand"></i> Free Shipping on Orders 500 EGP</span>
        <span className={item}><i className="fa-solid fa-gift text-brand"></i> New Arrivals Daily</span>
      </div>
      <div className="flex items-center gap-5">
        <a href="tel:+18001234567" className={`${item} hover:text-brand`}><i className="fa-solid fa-phone"></i> +1 (800) 123-4567</a>
        <a href="mailto:support@freshcart.com" className={`${item} hover:text-brand`}><i className="fa-regular fa-envelope"></i> support@freshcart.com</a>
        {isAuthed ? (
          <>
            <Link to="/account" className={`${item} hover:text-brand`}><i className="fa-regular fa-user"></i> {name}</Link>
            <button onClick={onSignOut} className={`${item} hover:text-red-500 cursor-pointer`}><i className="fa-solid fa-arrow-right-from-bracket"></i> Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/login" className={`${item} hover:text-brand`}><i className="fa-regular fa-user"></i> Sign In</Link>
            <Link to="/register" className={`${item} hover:text-brand`}><i className="fa-solid fa-user-plus"></i> Sign Up</Link>
          </>
        )}
      </div>
    </div>
  </div>
);

export default TopStrip;
