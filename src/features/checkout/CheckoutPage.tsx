"use client";

import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "@/lib/router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getAddresses, payCash, payOnline, saveAddress } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { egyptPhone } from "../../lib/rules";
import { useBasket } from "../../providers/BasketProvider";
import Spinner from "../../ui/Spinner";
import AddressInput from "./AddressInput";
import OrderBox from "./OrderBox";

const schema = yup.object({
  city: yup.string().trim().required("City is required").min(2, "City is too short"),
  details: yup.string().trim().required("Address details are required").min(5, "Please write the full address"),
  phone: egyptPhone,
});

const payments = [
  { key: "cash", icon: "fa-money-bill-wave", title: "Cash on Delivery", text: "Pay when your order arrives" },
  { key: "online", icon: "fa-credit-card", title: "Pay Online", text: "Visa, Mastercard via Stripe" },
];

const StepTitle = ({ n, children }: any) => (
  <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2"><span className="w-[28px] h-[28px] rounded-full bg-brand text-white text-sm flex items-center justify-center">{n}</span> {children}</h2>
);

const CheckoutPage = () => {
  const basket = useBasket();
  const go = useNavigate();
  const queries = useQueryClient();
  const [payment, setPayment] = useState("cash");
  const [remember, setRemember] = useState(false);
  const [selected, setSelected] = useState("");
  const done = useRef(false);
  const saved = useQuery({ queryKey: ["my-addresses"], queryFn: getAddresses });

  const { register, handleSubmit, reset, formState } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
    defaultValues: { city: "", details: "", phone: "" },
  });
  const { errors, isSubmitting } = formState;

  if (basket.loading && !basket.items.length) return <Spinner page label="Loading checkout..." />;
  if (!basket.items.length && !done.current) return <Navigate to="/cart" replace />;

  const order = async (address) => {
    if (!basket.cartId) {
      toast.error("Your cart is empty");
      return;
    }
    try {
      if (remember && !selected) {
        await saveAddress({ name: `${address.city} address`, ...address });
        queries.invalidateQueries({ queryKey: ["my-addresses"] });
      }
      if (payment === "online") {
        const res = await payOnline(basket.cartId, address);
        toast.loading("Redirecting to secure payment...");
        location.href = res.session.url;
        return;
      }
      await payCash(basket.cartId, address);
      done.current = true;
      queries.invalidateQueries({ queryKey: ["my-orders"] });
      toast.success("Order placed successfully!");
      go("/allorders");
      basket.reset();
    } catch (err) {
      toast.error(readMessage(err));
    }
  };

  const useSaved = ({ _id, city = "", details = "", phone = "" }: any) => {
    setSelected(_id);
    reset({ city, details, phone });
  };

  const input = (name) => ({ field: register(name), error: errors[name]?.message, onFocus: () => setSelected("") });
  const list = saved.data ?? [];

  return (
    <section className="shell py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <Link to="/cart" className="hover:text-brand">Cart</Link> / <span className="text-gray-800">Checkout</span></nav>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-receipt"></i></span>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
          <p className="text-sm text-gray-500">Complete your order in a few steps</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(order)} noValidate className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <StepTitle n={1}>Shipping Address</StepTitle>
            {saved.isLoading && <p className="text-sm text-gray-400 mb-4"><i className="fa-solid fa-spinner fa-spin mr-2"></i>Loading saved addresses...</p>}
            {!saved.isLoading && list.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">Saved Addresses</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {list.map((a) => (
                    <button type="button" key={a._id} onClick={() => useSaved(a)} className={`text-left rounded-xl border-2 p-4 transition cursor-pointer ${selected === a._id ? "border-brand bg-green-50" : "border-gray-100 hover:border-gray-300"}`}>
                      <p className="font-semibold text-sm text-gray-800 flex items-center gap-2"><i className="fa-solid fa-location-dot text-brand"></i>{a.name}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{a.details}, {a.city}</p>
                      <p className="text-xs text-gray-400 mt-1">{a.phone}</p>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3">Or enter a new address below</p>
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <AddressInput {...input("city")} label="City" icon="fa-city" placeholder="e.g. Cairo" />
              <AddressInput {...input("phone")} label="Phone Number" icon="fa-phone" placeholder="01xxxxxxxxx" />
            </div>
            <div className="mt-4">
              <AddressInput {...input("details")} multiline label="Address Details" icon="fa-location-dot" placeholder="Street, building, floor, apartment..." />
            </div>
            {!selected && (
              <label className="flex items-center gap-2 text-sm text-gray-600 mt-4 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-green-600 w-[16px] h-[16px]" /> Save this address for next time
              </label>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <StepTitle n={2}>Payment Method</StepTitle>
            <div className="grid sm:grid-cols-2 gap-4">
              {payments.map((p) => {
                const on = payment === p.key;
                return (
                  <button type="button" key={p.key} onClick={() => setPayment(p.key)} className={`relative text-left rounded-xl border-2 p-5 flex items-center gap-4 transition cursor-pointer ${on ? "border-brand bg-green-50" : "border-gray-100 hover:border-gray-300"}`}>
                    <span className={`w-[48px] h-[48px] rounded-xl flex items-center justify-center ${on ? "bg-brand text-white" : "bg-gray-100 text-gray-500"}`}><i className={`fa-solid ${p.icon} text-lg`}></i></span>
                    <span>
                      <span className="block font-bold text-gray-800">{p.title}</span>
                      <span className="block text-xs text-gray-500">{p.text}</span>
                    </span>
                    {on && <i className="fa-solid fa-circle-check text-brand absolute top-3 right-3"></i>}
                  </button>
                );
              })}
            </div>
            {payment === "online" && (
              <p className="text-xs text-gray-500 mt-4 flex items-center gap-2"><i className="fa-solid fa-lock text-brand"></i> You will be redirected to Stripe to complete your payment securely.</p>
            )}
          </div>
        </div>

        <OrderBox items={basket.items} count={basket.count} total={basket.total} method={payment} sending={isSubmitting} />
      </form>
    </section>
  );
};

export default CheckoutPage;
