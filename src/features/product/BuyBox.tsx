"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import toast from "react-hot-toast";
import { useBasket } from "../../providers/BasketProvider";
import { useFavorites } from "../../providers/FavoritesProvider";
import { egp, salePrice } from "../../lib/format";
import Rating from "../../ui/Rating";

const guarantees = [
  ["fa-truck", "Free Delivery", "Orders over 500 EGP"],
  ["fa-rotate-left", "30 Days Return", "Money back"],
  ["fa-shield-halved", "Secure Payment", "100% protected"],
];

const BuyBox = ({ product, off }: any) => {
  const basket = useBasket();
  const favorites = useFavorites();
  const go = useNavigate();
  const [amount, setAmount] = useState(1);

  const stock = product.quantity ?? 0;
  const inStock = stock > 0;
  const liked = favorites.has(product._id);
  const working = basket.pending[product._id];
  const unit = salePrice(product);

  const buyNow = async () => {
    if (await basket.add(product, amount)) go("/cart");
  };

  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard");
      }
    } catch {
      return;
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        {product.category && <Link to={`/categories/${product.category._id}`} className="text-xs font-semibold bg-green-50 text-brand px-3 py-1 rounded-full">{product.category.name}</Link>}
        {product.brand && <Link to={`/brands/${product.brand._id}`} className="text-xs font-semibold bg-purple-50 text-purple-600 px-3 py-1 rounded-full">{product.brand.name}</Link>}
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{product.title}</h1>
      <div className="flex items-center gap-3 mt-3">
        <Rating rate={product.ratingsAverage} size="text-sm" />
        <span className="text-sm text-gray-400">({product.ratingsQuantity} reviews)</span>
      </div>
      <div className="flex items-end gap-3 mt-5">
        <span className="text-3xl font-bold text-gray-800">{egp(unit)}</span>
        {product.priceAfterDiscount ? (
          <>
            <span className="text-lg text-gray-400 line-through">{egp(product.price)}</span>
            <span className="text-xs font-bold bg-red-50 text-red-500 px-2 py-1 rounded-md">Save {off}%</span>
          </>
        ) : null}
      </div>
      <p className={`mt-3 text-sm font-semibold flex items-center gap-2 ${inStock ? "text-brand" : "text-red-500"}`}>
        <i className={`fa-solid ${inStock ? "fa-circle-check" : "fa-circle-xmark"}`}></i>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
      <p className="text-gray-500 text-sm leading-[24px] mt-4 border-t border-gray-100 pt-4">{product.description}</p>

      <div className="mt-6">
        <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center border border-gray-200 rounded-xl bg-white">
            <button onClick={() => setAmount((n) => Math.max(1, n - 1))} className="w-[44px] h-[44px] text-gray-600 hover:text-brand cursor-pointer"><i className="fa-solid fa-minus text-sm"></i></button>
            <span className="w-[44px] text-center font-bold">{amount}</span>
            <button onClick={() => setAmount((n) => Math.min(stock || 1, n + 1))} className="w-[44px] h-[44px] text-gray-600 hover:text-brand cursor-pointer"><i className="fa-solid fa-plus text-sm"></i></button>
          </div>
          <span className="text-sm text-gray-400">{stock} available</span>
        </div>
      </div>

      <div className="flex items-center justify-between bg-green-50 rounded-xl px-5 py-4 mt-5">
        <span className="text-gray-600 font-medium">Total Price:</span>
        <span className="text-2xl font-bold text-brand">{egp(unit * amount)}</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-5">
        <button onClick={() => basket.add(product, amount)} disabled={working || !inStock} className="h-[52px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
          <i className={`fa-solid ${working ? "fa-spinner fa-spin" : "fa-cart-shopping"}`}></i> Add to Cart
        </button>
        <button onClick={buyNow} disabled={working || !inStock} className="h-[52px] rounded-xl bg-gray-900 hover:bg-black text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
          <i className="fa-solid fa-bolt"></i> Buy Now
        </button>
      </div>
      <div className="flex items-center justify-between mt-4">
        <button onClick={() => favorites.toggle(product)} className={`flex items-center gap-2 text-sm font-semibold cursor-pointer ${liked ? "text-red-500" : "text-gray-600 hover:text-red-500"}`}>
          <i className={`${liked ? "fa-solid" : "fa-regular"} fa-heart`}></i> {liked ? "Remove from Wishlist" : "Add to Wishlist"}
        </button>
        <button onClick={share} title="Share" className="w-[40px] h-[40px] rounded-full border border-gray-200 text-gray-600 hover:text-brand hover:border-brand cursor-pointer">
          <i className="fa-solid fa-share-nodes"></i>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-6 border-t border-gray-100 pt-6">
        {guarantees.map(([icon, title, text]) => (
          <div key={title} className="flex items-center gap-2">
            <span className="w-[38px] h-[38px] rounded-full bg-green-50 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${icon} text-sm`}></i></span>
            <span><span className="block text-xs font-bold text-gray-700">{title}</span><span className="block text-[11px] text-gray-400">{text}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyBox;
