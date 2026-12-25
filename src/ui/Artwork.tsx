"use client";

const floating = [
  { icon: "fa-apple-whole", tint: "text-red-500", spot: "top-[18%] left-[16%]", size: "text-[34px]" },
  { icon: "fa-carrot", tint: "text-orange-500", spot: "top-[12%] right-[20%]", size: "text-[30px]" },
  { icon: "fa-lemon", tint: "text-yellow-400", spot: "bottom-[24%] left-[12%]", size: "text-[30px]" },
  { icon: "fa-pepper-hot", tint: "text-red-600", spot: "bottom-[30%] right-[14%]", size: "text-[28px]" },
  { icon: "fa-leaf", tint: "text-green-500", spot: "top-[42%] left-[6%]", size: "text-[22px]" },
  { icon: "fa-seedling", tint: "text-green-600", spot: "top-[40%] right-[6%]", size: "text-[24px]" },
];

const Artwork = () => (
  <div className="relative h-[300px] rounded-2xl bg-gradient-to-br from-green-50 via-white to-emerald-100 overflow-hidden">
    <div className="absolute w-[220px] h-[220px] rounded-full bg-green-200/50 -right-[60px] -bottom-[60px]"></div>
    <div className="absolute w-[140px] h-[140px] rounded-full bg-emerald-200/40 -left-[40px] -top-[40px]"></div>
    {floating.map(({ icon, tint, spot, size }) => (
      <span key={icon} className={`absolute ${spot} w-[64px] h-[64px] rounded-2xl bg-white shadow-lg flex items-center justify-center`}>
        <i className={`fa-solid ${icon} ${tint} ${size}`}></i>
      </span>
    ))}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-[130px] h-[130px] rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-2xl flex items-center justify-center">
        <i className="fa-solid fa-basket-shopping text-white text-[56px]"></i>
      </div>
    </div>
  </div>
);

export default Artwork;
