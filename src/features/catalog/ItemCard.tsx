"use client";

import { Link } from "@/lib/router";
import { useBasket } from "../../providers/BasketProvider";
import { useFavorites } from "../../providers/FavoritesProvider";
import { egp, idOf, offPercent, salePrice } from "../../lib/format";
import Rating from "../../ui/Rating";

const roundBtn = "w-[34px] h-[34px] rounded-full bg-white shadow-md flex items-center justify-center";

const ItemCard = ({ item, row = false }: any) => {
  const basket = useBasket();
  const favorites = useFavorites();
  const id = idOf(item);
  const href = `/products/${id}`;
  const off = offPercent(item);
  const liked = favorites.has(id);
  const adding = basket.pending[id];

  return (
    <div className={`group bg-white rounded-xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 relative overflow-hidden ${row ? "flex gap-5 p-4" : "p-4"}`}>
      {off > 0 && <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">-{off}%</span>}

      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          title="Wishlist"
          disabled={favorites.pending[id]}
          onClick={() => favorites.toggle(item)}
          className={`${roundBtn} transition cursor-pointer hover:scale-110 ${liked ? "text-red-500" : "text-gray-500 hover:text-red-500"}`}
        >
          <i className={`${liked ? "fa-solid" : "fa-regular"} fa-heart text-sm`}></i>
        </button>
        <Link to={href} title="Quick view" className={`${roundBtn} text-gray-500 hover:text-brand transition opacity-0 group-hover:opacity-100`}>
          <i className="fa-regular fa-eye text-sm"></i>
        </Link>
      </div>

      <Link to={href} className={`block shrink-0 ${row ? "w-[160px]" : ""}`}>
        <img
          src={item.imageCover}
          alt={item.title}
          loading="lazy"
          className={`${row ? "h-[160px]" : "h-[200px]"} w-full object-contain group-hover:scale-105 transition duration-300`}
        />
      </Link>

      <div className={row ? "flex-1 flex flex-col justify-center" : "mt-4"}>
        <p className="text-xs text-brand font-medium">{item.category?.name}</p>
        <Link to={href}>
          <h3 className="text-sm font-semibold text-gray-800 mt-1 line-clamp-2 min-h-[40px] hover:text-brand transition">{item.title}</h3>
        </Link>
        {row && <p className="text-sm text-gray-500 line-clamp-2 mt-1">{item.description}</p>}
        <div className="mt-2">
          <Rating rate={item.ratingsAverage} reviews={item.ratingsQuantity} />
        </div>
        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-brand font-bold">{egp(salePrice(item))}</p>
            {item.priceAfterDiscount ? <p className="text-xs text-gray-400 line-through">{egp(item.price)}</p> : null}
          </div>
          <button
            title="Add to cart"
            disabled={adding}
            onClick={() => basket.add(item)}
            className="w-[38px] h-[38px] rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center shadow-md transition cursor-pointer disabled:opacity-60"
          >
            <i className={`fa-solid ${adding ? "fa-spinner fa-spin" : "fa-plus"}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
