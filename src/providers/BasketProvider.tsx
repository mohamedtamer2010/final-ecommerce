"use client";

import { createContext, useContext, useEffect, useReducer, useRef } from "react";
import toast from "react-hot-toast";
import { dropFromCart, emptyCart, fetchCart, pushToCart, setCartCount } from "../lib/endpoints";
import { readMessage } from "../lib/http";
import { idOf, pickProduct, salePrice } from "../lib/format";
import { drop, load, save } from "../lib/storage";
import { useSession } from "./SessionProvider";

const GUEST_KEY = "fc_guest_cart";
const BasketContext = createContext<any>(null);
const blank = { cartId: null, items: [], total: 0 };

const fromApi = (res) => {
  if (!res?.data) return blank;
  const items = res.data.products
    .filter((line) => line.product && typeof line.product === "object")
    .map((line) => ({ ...line.product, _id: idOf(line.product), count: line.count, price: line.price }));
  return { cartId: res.cartId ?? res.data._id, items, total: res.data.totalCartPrice ?? 0 };
};

const fromGuest = (items) => ({
  cartId: null,
  items,
  total: items.reduce((sum, line) => sum + salePrice(line) * line.count, 0),
});

const reducer = (state, action) => {
  switch (action.type) {
    case "set":
      return { ...state, ...action.basket };
    case "loading":
      return { ...state, loading: action.value };
    case "pending":
      return { ...state, pending: { ...state.pending, [action.id]: action.value } };
    default:
      return state;
  }
};

export function BasketProvider({ children }: any) {
  const { isAuthed } = useSession();
  const [state, dispatch] = useReducer(reducer, null, () => ({
    ...fromGuest(load(GUEST_KEY, [])),
    loading: false,
    pending: {},
  }));
  const merged = useRef(false);

  const put = (basket) => dispatch({ type: "set", basket });
  const flag = (id, value) => dispatch({ type: "pending", id, value });

  const writeGuest = (items) => {
    save(GUEST_KEY, items);
    put(fromGuest(items));
  };

  const refresh = async () => {
    dispatch({ type: "loading", value: true });
    try {
      put(fromApi(await fetchCart()));
    } catch (err) {
      if (err?.response?.status === 404) put(blank);
    } finally {
      dispatch({ type: "loading", value: false });
    }
  };

  useEffect(() => {
    if (!isAuthed) {
      merged.current = false;
      put(fromGuest(load(GUEST_KEY, [])));
      return;
    }
    if (merged.current) return;
    merged.current = true;

    const moveGuestItems = async () => {
      const guestItems = load(GUEST_KEY, []);
      for (const line of guestItems) {
        try {
          await pushToCart(line._id);
          if (line.count > 1) await setCartCount(line._id, line.count);
        } catch {
          continue;
        }
      }
      if (guestItems.length) drop(GUEST_KEY);
      await refresh();
    };

    moveGuestItems();
  }, [isAuthed]);

  const withFlag = async (id, job) => {
    flag(id, true);
    try {
      return await job();
    } catch (err) {
      toast.error(readMessage(err));
      return false;
    } finally {
      flag(id, false);
    }
  };

  const add = async (product, qty = 1) => {
    const id = idOf(product);

    if (!isAuthed) {
      const items = load(GUEST_KEY, []);
      const exists = items.some((line) => line._id === id);
      writeGuest(
        exists
          ? items.map((line) => (line._id === id ? { ...line, count: line.count + qty } : line))
          : [...items, { ...pickProduct(product), count: qty }]
      );
      toast.success("Product added to cart");
      return true;
    }

    return withFlag(id, async () => {
      const before = state.items.find((line) => line._id === id)?.count ?? 0;
      await pushToCart(id);
      if (qty > 1) await setCartCount(id, before + qty);
      await refresh();
      toast.success("Product added to cart");
      return true;
    });
  };

  const remove = async (id) => {
    if (!isAuthed) {
      writeGuest(load(GUEST_KEY, []).filter((line) => line._id !== id));
      toast.success("Item removed from cart");
      return;
    }
    await withFlag(id, async () => {
      put(fromApi(await dropFromCart(id)));
      toast.success("Item removed from cart");
    });
  };

  const setQty = async (id, count) => {
    if (count < 1) return remove(id);
    if (!isAuthed) {
      writeGuest(load(GUEST_KEY, []).map((line) => (line._id === id ? { ...line, count } : line)));
      return;
    }
    await withFlag(id, async () => put(fromApi(await setCartCount(id, count))));
  };

  const empty = async () => {
    if (!isAuthed) return writeGuest([]);
    dispatch({ type: "loading", value: true });
    try {
      await emptyCart();
      put(blank);
      toast.success("Cart cleared");
    } catch (err) {
      toast.error(readMessage(err));
    } finally {
      dispatch({ type: "loading", value: false });
    }
  };

  const count = state.items.reduce((sum, line) => sum + line.count, 0);

  return (
    <BasketContext.Provider value={{ ...state, count, add, setQty, remove, empty, refresh, reset: () => put(blank) }}>
      {children}
    </BasketContext.Provider>
  );
}

export const useBasket = () => useContext(BasketContext);
