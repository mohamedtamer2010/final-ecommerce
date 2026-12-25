"use client";

import { useState } from "react";

const TextField = ({ field, error, label, icon, type = "text", placeholder, aside, note }: any) => {
  const [visible, setVisible] = useState(false);
  const secret = type === "password";
  const inputType = secret && visible ? "text" : type;
  const borders = error
    ? "border-red-400 focus:border-red-500"
    : "border-gray-200 focus:border-brand focus:ring-4 focus:ring-green-50";

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={field.name} className="text-sm font-semibold text-gray-700">{label}</label>
        {aside}
      </div>
      <div className="relative mt-2">
        <i className={`fa-solid ${icon} absolute left-4 top-[16px] text-gray-400 text-sm`}></i>
        <input
          id={field.name}
          type={inputType}
          placeholder={placeholder}
          {...field}
          className={`w-full h-[48px] rounded-xl border bg-white pl-[42px] ${secret ? "pr-[44px]" : "pr-4"} text-sm outline-none transition ${borders}`}
        />
        {secret && (
          <button type="button" onClick={() => setVisible((v) => !v)} className="absolute right-4 top-[14px] text-gray-400 hover:text-gray-600 cursor-pointer">
            <i className={`fa-regular ${visible ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        )}
      </div>
      {error ? (
        <p className="text-xs text-red-500 mt-1"><i className="fa-solid fa-circle-exclamation mr-1"></i>{error}</p>
      ) : note ? (
        <p className="text-xs text-gray-400 mt-1">{note}</p>
      ) : null}
    </div>
  );
};

export default TextField;
