"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { dropFromWishlist, fetchWishlist, pushToWishlist } from "../lib/endpoints";
import { readMessage } from "../lib/http";
import { idOf, pickProduct } from "../lib/format";
import { drop, load, save } from "../lib/storage";
import { useSession } from "./SessionProvider";

const GUEST_KEY = "fc_guest_wishlist";
const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: any) {
  const { isAuthed } = useSession();
  const [items, setItems] = useState(() => load(GUEST_KEY, []));
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState({});
  const merged = useRef(false);

  const refresh = async () => {
    setLoading(true);
    try {
      setItems(await fetchWishlist());
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthed) {
      merged.current = false;
      setItems(load(GUEST_KEY, []));
      return;
    }
    if (merged.current) return;
    merged.current = true;

    (async () => {
      for (const item of load(GUEST_KEY, [])) {
        await pushToWishlist(item._id).catch(() => null);
      }
      drop(GUEST_KEY);
      await refresh();
    })();
  }, [isAuthed]);

  const ids = items.map(idOf);
  const has = (id) => ids.includes(id);

  const toggle = async (product) => {
    const id = idOf(product);
    const saved = has(id);
    const message = saved ? "Removed from wishlist" : "Added to wishlist";

    if (!isAuthed) {
      const list = load(GUEST_KEY, []);
      const next = saved ? list.filter((item) => item._id !== id) : [...list, pickProduct(product)];
      save(GUEST_KEY, next);
      setItems(next);
      toast.success(message);
      return;
    }

    setPending((old) => ({ ...old, [id]: true }));
    try {
      if (saved) {
        await dropFromWishlist(id);
        setItems((old) => old.filter((item) => idOf(item) !== id));
      } else {
        await pushToWishlist(id);
        setItems((old) => [...old, pickProduct(product)]);
      }
      toast.success(message);
    } catch (err) {
      toast.error(readMessage(err));
    } finally {
      setPending((old) => ({ ...old, [id]: false }));
    }
  };

  return (
    <FavoritesContext.Provider value={{ items, ids, loading, pending, has, toggle, refresh }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
