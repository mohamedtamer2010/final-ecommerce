"use client";

import { Link } from "@/lib/router";

const buttonClass = "bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-6 py-3 rounded-lg transition";

const EmptyState = ({ icon = "fa-box-open", title, text, cta, href = "/products", onClick, compact = false }: any) => {
  let action = null;
  if (cta && onClick) {
    action = (
      <button onClick={onClick} className={`${buttonClass} cursor-pointer`}>
        {cta}
      </button>
    );
  } else if (cta) {
    action = (
      <Link to={href} className={`${buttonClass} inline-flex items-center gap-2`}>
        {cta} <i className="fa-solid fa-arrow-right text-xs"></i>
      </Link>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center ${compact ? "py-10" : "py-[70px]"}`}>
      <div className="w-[88px] h-[88px] rounded-full bg-gray-100 flex items-center justify-center mb-5">
        <i className={`fa-solid ${icon} text-[34px] text-gray-400`}></i>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {text ? <p className="text-sm text-gray-500 max-w-md mb-6">{text}</p> : null}
      {action}
    </div>
  );
};

export default EmptyState;
