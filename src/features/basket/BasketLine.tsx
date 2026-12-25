"use client";

import { Link } from "@/lib/router";
import { egp, salePrice } from "../../lib/format";

const BasketLine = ({ line, working, onQty, onAskRemove }: any) => {
  const href = `/products/${line._id}`;
  const unit = salePrice(line);

  return (
    <div className={`bg-white rounded-xl border border-gray-100 p-4 flex gap-4 items-center transition ${working ? "opacity-60" : ""}`}>
      <Link to={href} className="w-[96px] h-[96px] shrink-0 rounded-lg bg-gray-50 p-2">
        <img src={line.imageCover} alt={line.title} className="w-full h-full object-contain" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={href} className="font-semibold text-gray-800 hover:text-brand line-clamp-1">{line.title}</Link>
        {line.category?.name && <span className="inline-block text-[11px] bg-green-50 text-brand font-semibold px-2 py-0.5 rounded-full mt-1">{line.category.name}</span>}
        <p className="text-sm font-bold text-brand mt-1">{egp(unit)}</p>
        <div className="flex items-center gap-2 mt-2">
          <button onClick={() => onQty(line.count - 1)} disabled={working || line.count <= 1} className="w-[30px] h-[30px] rounded-lg border border-gray-200 text-gray-600 hover:border-brand hover:text-brand cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
            <i className="fa-solid fa-minus text-xs"></i>
          </button>
          <span className="w-[32px] text-center font-bold text-sm">{working ? <i className="fa-solid fa-spinner fa-spin text-brand"></i> : line.count}</span>
          <button onClick={() => onQty(line.count + 1)} disabled={working} className="w-[30px] h-[30px] rounded-lg bg-brand text-white hover:bg-brand-dark cursor-pointer disabled:opacity-40">
            <i className="fa-solid fa-plus text-xs"></i>
          </button>
        </div>
      </div>
      <div className="text-right flex flex-col items-end gap-3">
        <div>
          <p className="text-[11px] text-gray-400">Total</p>
          <p className="font-bold text-gray-800">{egp(unit * line.count)}</p>
        </div>
        <button onClick={onAskRemove} title="Remove" className="w-[36px] h-[36px] rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition cursor-pointer">
          <i className="fa-solid fa-trash-can text-sm"></i>
        </button>
      </div>
    </div>
  );
};

export default BasketLine;
