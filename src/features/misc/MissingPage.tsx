"use client";

import { Link, useNavigate } from "@/lib/router";

const shortcuts = { "All Products": "/products", Categories: "/categories", Brands: "/brands", "Contact Us": "/contact" };

const MissingPage = () => {
  const go = useNavigate();
  return (
    <section className="shell py-16 text-center">
      <div className="relative w-[180px] h-[180px] mx-auto rounded-3xl bg-white shadow-xl flex items-center justify-center">
        <i className="fa-solid fa-cart-shopping text-[72px] text-brand"></i>
        <span className="absolute -top-4 -right-4 w-[60px] h-[60px] rounded-full bg-brand text-white font-bold text-lg flex items-center justify-center shadow-lg">404</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-10">Oops! Nothing Here</h1>
      <p className="text-gray-500 mt-4 max-w-md mx-auto">Looks like this page went out of stock! Don't worry, there's plenty more fresh content to explore.</p>
      <div className="flex justify-center gap-3 mt-8">
        <Link to="/" className="h-[48px] px-6 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center gap-2 shadow-lg"><i className="fa-solid fa-house"></i> Go to Homepage</Link>
        <button onClick={() => go(-1)} className="h-[48px] px-6 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold flex items-center gap-2 hover:border-brand cursor-pointer"><i className="fa-solid fa-arrow-left"></i> Go Back</button>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 max-w-lg mx-auto mt-10">
        <p className="text-xs font-bold tracking-widest text-gray-400 mb-4">POPULAR DESTINATIONS</p>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.entries(shortcuts).map(([text, to]) => (
            <Link key={text} to={to} className="text-sm px-4 py-2 rounded-full bg-gray-50 hover:bg-green-50 hover:text-brand text-gray-600 transition">{text}</Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissingPage;
