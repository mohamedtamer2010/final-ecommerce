"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const highlights = ["Fresh Picks Weekly", "Free Delivery Codes", "Members-Only Deals"];
const stores = [
  { icon: "fa-apple text-2xl", small: "Download on the", big: "App Store" },
  { icon: "fa-google-play text-xl", small: "Get it on", big: "Google Play" },
];

const Newsletter = () => {
  const [mail, setMail] = useState("");

  const join = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(mail)) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("Thanks for subscribing!");
    setMail("");
  };

  return (
    <section className="shell py-12">
      <div className="rounded-3xl bg-gradient-to-br from-green-50 via-white to-emerald-50 border border-green-100 p-8 md:p-12 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-[48px] h-[48px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-envelope"></i></span>
            <div>
              <p className="text-xs font-bold text-brand tracking-widest">NEWSLETTER</p>
              <p className="text-xs text-gray-500">50,000+ subscribers</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Get the Freshest Updates <span className="block text-brand">Delivered Free</span></h2>
          <p className="text-gray-500 mt-3">Weekly recipes, seasonal offers & exclusive member perks.</p>
          <div className="flex flex-wrap gap-3 mt-5">
            {highlights.map((text) => (
              <span key={text} className="text-xs bg-white border border-green-100 rounded-full px-3 py-2 text-gray-600 flex items-center gap-2">
                <i className="fa-solid fa-circle-check text-brand"></i> {text}
              </span>
            ))}
          </div>
          <form onSubmit={join} className="flex flex-col sm:flex-row gap-3 mt-6 max-w-[520px]">
            <input value={mail} onChange={(e) => setMail(e.target.value)} placeholder="you@example.com" className="flex-1 h-[50px] rounded-xl border border-gray-200 bg-white px-5 text-sm outline-none focus:border-brand" />
            <button className="h-[50px] px-6 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer">
              Subscribe <i className="fa-solid fa-arrow-right text-xs"></i>
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-3"><i className="fa-solid fa-lock text-brand mr-1"></i> Unsubscribe anytime. No spam, ever.</p>
        </div>
        <div className="bg-[#111827] rounded-2xl p-7 text-white">
          <span className="inline-flex items-center gap-2 text-xs bg-brand/20 text-green-300 px-3 py-1 rounded-full"><i className="fa-solid fa-mobile-screen"></i> MOBILE APP</span>
          <h3 className="text-2xl font-bold mt-4">Shop Faster on Our App</h3>
          <p className="text-sm text-gray-400 mt-2">Get app-exclusive deals & 15% off your first order.</p>
          <div className="flex flex-col gap-3 mt-6">
            {stores.map((store) => (
              <a key={store.big} href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-xl px-4 py-3 transition">
                <i className={`fa-brands ${store.icon}`}></i>
                <span><span className="block text-[11px] text-gray-400">{store.small}</span><span className="block text-sm font-semibold">{store.big}</span></span>
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-5"><span className="text-amber-400">★★★★★</span> 4.9 · 100K+ downloads</p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
