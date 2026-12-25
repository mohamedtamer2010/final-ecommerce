"use client";

import { Link, useNavigate } from "@/lib/router";
import { egp } from "../../lib/format";

const memberPoints = ["Secure checkout with SSL", "Cash on delivery available", "Pay online with your card"];
const guestPoints = ["Your cart items will be saved", "Track your orders easily", "Access exclusive member deals"];
const mainBtn = "w-full h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer";

const Row = ({ label, value, valueClass, last }: any) => (
  <div className={`flex justify-between text-sm text-gray-600 ${last ? "mb-4" : "mb-3"}`}>
    <span>{label}</span>
    <span className={`font-semibold ${valueClass}`}>{value}</span>
  </div>
);

const Summary = ({ total, count, isAuthed }: any) => {
  const go = useNavigate();
  return (
    <aside className="bg-white rounded-xl border border-gray-100 overflow-hidden lg:sticky lg:top-[100px]">
      <div className="bg-[#111827] text-white px-6 py-4 font-bold">Order Summary</div>
      <div className="p-6">
        <Row label={`Subtotal (${count} items)`} value={egp(total)} valueClass="text-gray-800" />
        <Row label="Shipping" value={total >= 500 ? "Free" : "Calculated at checkout"} valueClass="text-brand" last />
        <div className="flex justify-between border-t border-gray-100 pt-4 mb-6"><span className="font-bold text-gray-800">Estimated Total</span><span className="font-bold text-xl text-brand">{egp(total)}</span></div>
        {isAuthed ? (
          <button onClick={() => go("/checkout")} className={mainBtn}>
            <i className="fa-solid fa-lock"></i> Proceed to Checkout
          </button>
        ) : (
          <>
            <button onClick={() => go("/login?redirect=/cart")} className={mainBtn}>
              <i className="fa-solid fa-user"></i> Login to Checkout
            </button>
            <p className="text-xs text-center text-gray-500 mt-3">Don't have an account? <Link to="/register" className="text-brand font-semibold">Sign up</Link></p>
          </>
        )}
        <ul className="mt-5 space-y-2 text-xs text-gray-500">
          {(isAuthed ? memberPoints : guestPoints).map((point) => (
            <li key={point}><i className="fa-solid fa-check text-brand mr-2"></i>{point}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Summary;
