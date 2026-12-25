"use client";

import { Link } from "@/lib/router";

const offers = [
  {
    tag: "Deal of the Day",
    tagIcon: "fa-fire",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    off: "40% OFF",
    code: "ORGANIC40",
    cta: "Shop Now",
    to: "/products",
    bg: "from-emerald-500 to-green-700",
    btn: "text-green-700",
  },
  {
    tag: "New Arrivals",
    tagIcon: "fa-wand-magic-sparkles",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    off: "25% OFF",
    code: "FRESH25",
    cta: "Explore Now",
    to: "/products?sort=-createdAt",
    bg: "from-orange-400 to-rose-500",
    btn: "text-rose-500",
  },
];

const OfferCards = () => (
  <section className="shell py-8 grid md:grid-cols-2 gap-6">
    {offers.map((offer) => (
      <div key={offer.title} className={`relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-br ${offer.bg}`}>
        <div className="absolute -right-[40px] -top-[40px] w-[180px] h-[180px] rounded-full bg-white/10"></div>
        <div className="absolute right-[40px] bottom-[-60px] w-[140px] h-[140px] rounded-full bg-white/10"></div>
        <span className="inline-flex items-center gap-2 bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-4"><i className={`fa-solid ${offer.tagIcon}`}></i> {offer.tag}</span>
        <h3 className="text-2xl md:text-3xl font-bold">{offer.title}</h3>
        <p className="text-white/85 mt-2">{offer.text}</p>
        <div className="flex items-center gap-3 mt-5">
          <span className="text-3xl font-bold">{offer.off}</span>
          <span className="text-xs text-white/80">Use code: <b>{offer.code}</b></span>
        </div>
        <Link to={offer.to} className={`inline-flex items-center gap-2 bg-white ${offer.btn} font-semibold text-sm px-5 py-2.5 rounded-lg mt-6 hover:gap-3 transition-all`}>
          {offer.cta} <i className="fa-solid fa-arrow-right text-xs"></i>
        </Link>
      </div>
    ))}
  </section>
);

export default OfferCards;
