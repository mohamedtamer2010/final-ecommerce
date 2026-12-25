"use client";

import ItemCard from "./ItemCard";
import { idOf } from "../../lib/format";

const ItemList = ({ items, rows = false }: any) => (
  <div className={rows ? "flex flex-col gap-4" : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5"}>
    {items.map((item) => <ItemCard key={idOf(item)} item={item} row={rows} />)}
  </div>
);

export default ItemList;
