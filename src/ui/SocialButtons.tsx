"use client";

import toast from "react-hot-toast";

const providers = [
  { name: "Google", icon: "fa-google text-red-500" },
  { name: "Facebook", icon: "fa-facebook text-blue-600" },
];

const SocialButtons = ({ inline = false }: any) => (
  <div className={inline ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3"}>
    {providers.map(({ name, icon }) => (
      <button
        key={name}
        type="button"
        onClick={() => toast(`${name} sign in is coming soon`, { icon: "🔒" })}
        className="h-[46px] rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center justify-center gap-3 cursor-pointer transition"
      >
        <i className={`fa-brands ${icon}`}></i> {inline ? name : `Continue with ${name}`}
      </button>
    ))}
  </div>
);

export default SocialButtons;
