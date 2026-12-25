"use client";

const perks = [
  ["fa-truck", "Free Shipping", "On orders over 500 EGP"],
  ["fa-rotate-left", "Easy Returns", "14-day return policy"],
  ["fa-shield-halved", "Secure Payment", "100% secure checkout"],
  ["fa-headset", "24/7 Support", "Contact us anytime"],
];

const Perks = () => (
  <section className="bg-green-50 border-t border-green-100">
    <div className="shell py-7 grid grid-cols-2 lg:grid-cols-4 gap-5">
      {perks.map(([icon, title, text]) => (
        <div key={title} className="flex items-center gap-3">
          <div className="w-[44px] h-[44px] rounded-xl bg-green-100 text-brand flex items-center justify-center shrink-0">
            <i className={`fa-solid ${icon}`}></i>
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-800">{title}</h4>
            <p className="text-xs text-gray-500">{text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Perks;
