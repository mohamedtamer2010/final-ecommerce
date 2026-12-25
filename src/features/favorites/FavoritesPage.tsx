"use client";

import { Link } from "@/lib/router";
import { useFavorites } from "../../providers/FavoritesProvider";
import { useBasket } from "../../providers/BasketProvider";
import { useSession } from "../../providers/SessionProvider";
import { egp, idOf, salePrice } from "../../lib/format";
import Spinner from "../../ui/Spinner";

const NothingSaved = ({ isAuthed }: any) => (
  <div className="shell py-[70px] flex flex-col items-center text-center">
    <div className="w-[88px] h-[88px] rounded-full bg-gray-100 flex items-center justify-center mb-5"><i className="fa-regular fa-heart text-[34px] text-gray-400"></i></div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">Your wishlist is empty</h3>
    <p className="text-sm text-gray-500 max-w-md mb-6">Browse products and save your favorites here.{isAuthed ? "" : " Sign in to sync your wishlist across devices."}</p>
    <Link to="/products" className="bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-8 py-3 rounded-lg inline-flex items-center gap-2">Browse Products <i className="fa-solid fa-arrow-right text-xs"></i></Link>
    {!isAuthed && <Link to="/login" className="text-sm text-gray-600 mt-4 hover:text-brand">Sign In</Link>}
  </div>
);

const FavoriteRow = ({ item }: any) => {
  const favorites = useFavorites();
  const basket = useBasket();
  const id = idOf(item);
  const href = `/products/${id}`;
  const alreadyInBasket = basket.items.some((line) => line._id === id);
  const available = item.quantity === undefined || item.quantity > 0;

  return (
    <div className="grid md:grid-cols-[2fr_1fr_1fr_1.2fr] gap-4 items-center px-6 py-4 border-t border-gray-100">
      <div className="flex items-center gap-4">
        <Link to={href} className="w-[70px] h-[70px] shrink-0 rounded-lg bg-gray-50 p-1"><img src={item.imageCover} alt={item.title} className="w-full h-full object-contain" /></Link>
        <div className="min-w-0">
          <Link to={href} className="font-semibold text-gray-800 hover:text-brand line-clamp-2">{item.title}</Link>
          <p className="text-xs text-gray-400">{item.category?.name}</p>
        </div>
      </div>
      <div>
        <p className="font-bold text-gray-800">{egp(salePrice(item))}</p>
        {item.priceAfterDiscount ? <p className="text-xs text-gray-400 line-through">{egp(item.price)}</p> : null}
      </div>
      <span className={`text-xs font-semibold w-fit px-3 py-1 rounded-full ${available ? "bg-green-50 text-brand" : "bg-red-50 text-red-500"}`}>
        <i className="fa-solid fa-circle text-[6px] mr-2 align-middle"></i>{available ? "In Stock" : "Out of Stock"}
      </span>
      <div className="flex md:justify-end items-center gap-2">
        {alreadyInBasket ? (
          <Link to="/cart" className="h-[38px] px-4 rounded-lg border border-brand text-brand text-sm font-semibold flex items-center gap-2"><i className="fa-solid fa-check"></i> View Cart</Link>
        ) : (
          <button onClick={() => basket.add(item)} disabled={basket.pending[id] || !available} className="h-[38px] px-4 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-60">
            <i className={`fa-solid ${basket.pending[id] ? "fa-spinner fa-spin" : "fa-cart-shopping"}`}></i> Add to Cart
          </button>
        )}
        <button onClick={() => favorites.toggle(item)} disabled={favorites.pending[id]} title="Remove" className="w-[38px] h-[38px] rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 cursor-pointer">
          <i className={`fa-solid ${favorites.pending[id] ? "fa-spinner fa-spin" : "fa-trash-can"} text-sm`}></i>
        </button>
      </div>
    </div>
  );
};

const FavoritesPage = () => {
  const { items, loading } = useFavorites();
  const { isAuthed } = useSession();

  if (loading && !items.length) return <Spinner page label="Loading your wishlist..." />;
  if (!items.length) return <NothingSaved isAuthed={isAuthed} />;

  return (
    <section className="shell py-10">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-[44px] h-[44px] rounded-xl bg-red-50 text-red-500 flex items-center justify-center"><i className="fa-solid fa-heart"></i></span>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Wishlist</h1>
          <p className="text-sm text-gray-500">{items.length} {items.length === 1 ? "item" : "items"} saved</p>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1.2fr] gap-4 px-6 py-4 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
          {["Product", "Price", "Status"].map((h) => <span key={h}>{h}</span>)}
          <span className="text-right">Actions</span>
        </div>
        {items.map((item) => <FavoriteRow key={idOf(item)} item={item} />)}
      </div>
      <Link to="/products" className="inline-block mt-6 text-sm font-semibold text-brand hover:text-brand-dark"><i className="fa-solid fa-arrow-left mr-2"></i>Continue Shopping</Link>
    </section>
  );
};

export default FavoritesPage;
