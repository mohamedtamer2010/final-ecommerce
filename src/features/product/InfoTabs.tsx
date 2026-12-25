"use client";

import { useState } from "react";
import Rating from "../../ui/Rating";

const policies = [
  {
    icon: "fa-truck-fast",
    title: "Shipping Information",
    points: ["Free shipping on orders over 500 EGP", "Standard delivery: 3-5 business days", "Express delivery available in major cities", "Track your order from your account"],
  },
  {
    icon: "fa-rotate-left",
    title: "Returns & Refunds",
    points: ["30-day hassle-free returns", "Full refund to the original payment method", "Items must be unused and in original packaging", "Contact support to start a return"],
  },
];

const DetailsPane = ({ product }: any) => {
  const facts = {
    Category: product.category?.name,
    Subcategory: product.subcategory?.map((s) => s.name).join(", "),
    Brand: product.brand?.name,
    "Items Sold": product.sold ?? 0,
    Available: product.quantity ?? 0,
  };
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold text-gray-800 mb-3">About this Product</h3>
        <p className="text-sm text-gray-500 leading-[24px]">{product.description}</p>
      </div>
      <div>
        <h3 className="font-bold text-gray-800 mb-3">Product Information</h3>
        <dl className="text-sm divide-y divide-gray-100">
          {Object.entries(facts).map(([key, value]) => (
            <div key={key} className="flex justify-between py-2"><dt className="text-gray-500">{key}</dt><dd className="font-semibold text-gray-800 text-right">{value || "-"}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
};

const ReviewsPane = ({ product }: any) => {
  const average = Number(product.ratingsAverage || 0).toFixed(1);
  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      <div className="text-center bg-green-50 rounded-2xl px-10 py-8">
        <p className="text-5xl font-bold text-gray-800">{average}</p>
        <div className="flex justify-center mt-2"><Rating rate={product.ratingsAverage} size="text-base" /></div>
        <p className="text-sm text-gray-500 mt-2">Based on {product.ratingsQuantity} reviews</p>
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-gray-800 mb-2">Customer Reviews</h3>
        <p className="text-sm text-gray-500 leading-[24px]">
          This product has an average rating of {average} out of 5 from {product.ratingsQuantity} verified customers. Bought it already? Your opinion helps other shoppers make better choices.
        </p>
      </div>
    </div>
  );
};

const ShippingPane = () => (
  <div className="grid md:grid-cols-2 gap-6">
    {policies.map(({ icon, title, points }) => (
      <div key={title} className="rounded-xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><i className={`fa-solid ${icon} text-brand`}></i> {title}</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          {points.map((point) => <li key={point} className="flex gap-2"><i className="fa-solid fa-check text-brand mt-1"></i>{point}</li>)}
        </ul>
      </div>
    ))}
  </div>
);

const panes = { details: DetailsPane, reviews: ReviewsPane, shipping: ShippingPane };

const InfoTabs = ({ product }: any) => {
  const [active, setActive] = useState("details");
  const tabs = [
    { key: "details", icon: "fa-circle-info", text: "Product Details" },
    { key: "reviews", icon: "fa-star", text: `Reviews (${product.ratingsQuantity || 0})` },
    { key: "shipping", icon: "fa-truck", text: "Shipping & Returns" },
  ];
  const Pane = panes[active];

  return (
    <section className="shell pb-10">
      <div className="bg-white rounded-2xl border border-gray-100">
        <div className="flex overflow-x-auto border-b border-gray-100">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActive(tab.key)} className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 cursor-pointer transition ${active === tab.key ? "border-brand text-brand" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
              <i className={`fa-solid ${tab.icon} mr-2`}></i>{tab.text}
            </button>
          ))}
        </div>
        <div className="p-6 md:p-8">
          <Pane product={product} />
        </div>
      </div>
    </section>
  );
};

export default InfoTabs;
