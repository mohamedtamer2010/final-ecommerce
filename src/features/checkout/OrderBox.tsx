"use client";

import { Link } from "@/lib/router";
import { egp, salePrice } from "../../lib/format";

const OrderBox = ({ items, count, total, method, sending }: any) => {
  let label = <><i className="fa-solid fa-lock"></i> Pay {egp(total)}</>;
  if (method === "cash") label = <><i className="fa-solid fa-check"></i> Place Order</>;
  if (sending) label = <><i className="fa-solid fa-spinner fa-spin"></i> Processing...</>;

  const lines = [
    ["Subtotal", egp(total), "text-gray-800"],
    ["Shipping", "Free", "text-brand"],
    ["Tax", egp(0), "text-gray-800"],
  ];

  return (
    <aside className="bg-white rounded-2xl border border-gray-100 overflow-hidden lg:sticky lg:top-[100px]">
      <div className="bg-[#111827] text-white px-6 py-4 font-bold flex justify-between"><span>Order Summary</span><span className="text-sm font-normal text-gray-300">{count} items</span></div>
      <div className="p-6">
        <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto thin-scroll pr-1 mb-5">
          {items.map((line) => (
            <div key={line._id} className="flex items-center gap-3">
              <div className="relative w-[52px] h-[52px] shrink-0 rounded-lg bg-gray-50 p-1">
                <img src={line.imageCover} alt="" className="w-full h-full object-contain" />
                <span className="absolute -top-2 -right-2 w-[20px] h-[20px] rounded-full bg-gray-700 text-white text-[10px] font-bold flex items-center justify-center">{line.count}</span>
              </div>
              <p className="flex-1 text-sm text-gray-700 line-clamp-1">{line.title}</p>
              <p className="text-sm font-semibold text-gray-800">{egp(salePrice(line) * line.count)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
          {lines.map(([name, value, color]) => (
            <div key={name} className="flex justify-between text-gray-600"><span>{name}</span><span className={`font-semibold ${color}`}>{value}</span></div>
          ))}
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-4 mt-4 mb-6"><span className="font-bold text-gray-800">Total</span><span className="font-bold text-2xl text-brand">{egp(total)}</span></div>
        <button type="submit" disabled={sending} className="w-full h-[52px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
          {label}
        </button>
        <Link to="/cart" className="block text-center text-sm text-gray-500 hover:text-brand mt-4"><i className="fa-solid fa-arrow-left mr-2"></i>Back to Cart</Link>
      </div>
    </aside>
  );
};

export default OrderBox;
