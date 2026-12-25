"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { egp, shortDate } from "../../lib/format";

const Status = ({ ok, good, waiting, icon }: any) => (
  <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 ${ok ? "bg-green-50 text-brand" : "bg-amber-50 text-amber-600"}`}>
    <i className={`fa-solid ${ok ? "fa-circle-check" : icon}`}></i> {ok ? good : waiting}
  </span>
);

const OrderCard = ({ order }: any) => {
  const [expanded, setExpanded] = useState(false);
  const lines = order.cartItems;
  const byCard = order.paymentMethodType === "card";
  const address = order.shippingAddress ?? {};

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div className="p-5 md:p-6 flex flex-wrap items-center gap-5 justify-between">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {lines.slice(0, 3).map((line) => (
              <img key={line._id} src={line.product?.imageCover} alt="" className="w-[52px] h-[52px] rounded-xl border-2 border-white bg-gray-50 object-contain" />
            ))}
          </div>
          <div>
            <p className="font-bold text-gray-800">Order #{order.id ?? order._id.slice(-6)}</p>
            <p className="text-xs text-gray-500">{shortDate(order.createdAt)} · {lines.length} {lines.length === 1 ? "item" : "items"}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-600"><i className={`fa-solid ${byCard ? "fa-credit-card" : "fa-money-bill-wave"} mr-1`}></i>{byCard ? "Card" : "Cash"}</span>
          <Status ok={order.isPaid} good="Paid" waiting="Not Paid" icon="fa-clock" />
          <Status ok={order.isDelivered} good="Delivered" waiting="Processing" icon="fa-truck" />
        </div>
        <div className="flex items-center gap-4">
          <p className="text-xl font-bold text-brand">{egp(order.totalOrderPrice)}</p>
          <button onClick={() => setExpanded((v) => !v)} className="h-[38px] px-4 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:border-brand hover:text-brand cursor-pointer">
            {expanded ? "Hide" : "Details"} <i className={`fa-solid fa-chevron-${expanded ? "up" : "down"} text-xs ml-1`}></i>
          </button>
        </div>
      </div>
      {expanded && (
        <div className="border-t border-gray-100 p-5 md:p-6 grid lg:grid-cols-[1fr_300px] gap-6 bg-gray-50/50">
          <div className="flex flex-col gap-3">
            {lines.map((line) => (
              <div key={line._id} className="flex items-center gap-4 bg-white rounded-xl p-3 border border-gray-100">
                <img src={line.product?.imageCover} alt="" className="w-[60px] h-[60px] rounded-lg object-contain bg-gray-50" />
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${line.product?._id ?? line.product?.id}`} className="text-sm font-semibold text-gray-800 hover:text-brand line-clamp-1">{line.product?.title}</Link>
                  <p className="text-xs text-gray-400">{line.product?.category?.name} · Qty: {line.count}</p>
                </div>
                <p className="font-semibold text-sm text-gray-800">{egp(line.price * line.count)}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5 text-sm">
            <h4 className="font-bold text-gray-800 mb-3"><i className="fa-solid fa-location-dot text-brand mr-2"></i>Shipping Address</h4>
            <p className="text-gray-600">{address.details}</p>
            <p className="text-gray-600">{address.city}</p>
            <p className="text-gray-400 mb-4">{address.phone}</p>
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{egp(order.shippingPrice)}</span></div>
              <div className="flex justify-between text-gray-500"><span>Tax</span><span>{egp(order.taxPrice)}</span></div>
              <div className="flex justify-between font-bold text-gray-800"><span>Total</span><span className="text-brand">{egp(order.totalOrderPrice)}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
