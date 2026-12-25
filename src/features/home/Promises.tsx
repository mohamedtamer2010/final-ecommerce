"use client";

const promises = [
  ["fa-truck", "Free Shipping", "On orders over 500 EGP", "bg-blue-50 text-blue-500"],
  ["fa-shield-halved", "Secure Payment", "100% secure transactions", "bg-green-50 text-green-600"],
  ["fa-rotate-left", "Easy Returns", "14-day return policy", "bg-orange-50 text-orange-500"],
  ["fa-headset", "24/7 Support", "Dedicated support team", "bg-purple-50 text-purple-500"],
];

const Promises = () => (
  <section className="shell py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {promises.map(([icon, title, text, tint]) => (
      <div key={title} className="bg-white rounded-xl p-5 flex items-center gap-4 shadow-sm border border-gray-100 hover:shadow-md transition">
        <div className={`w-[50px] h-[50px] rounded-full flex items-center justify-center ${tint}`}>
          <i className={`fa-solid ${icon} text-lg`}></i>
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
          <p className="text-xs text-gray-500">{text}</p>
        </div>
      </div>
    ))}
  </section>
);

export default Promises;
