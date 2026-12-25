"use client";

import { useState } from "react";
import { Link, NavLink } from "@/lib/router";
import { useCategoryList } from "../../hooks/useCatalog";

const featured = ["Electronics", "Women's Fashion", "Men's Fashion", "Beauty & Health"];
const dropLink = "block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-brand";

export const linkStyle = ({ isActive }: any) =>
  `text-[15px] font-medium transition ${isActive ? "text-brand" : "text-gray-700 hover:text-brand"}`;

const MainLinks = () => {
  const [hover, setHover] = useState(false);
  const { data: all = [] } = useCategoryList();

  const chosen = featured.flatMap((name) => all.filter((cat) => cat.name === name));
  const menu = chosen.length ? chosen : all.slice(0, 4);
  const close = () => setHover(false);

  return (
    <nav className="hidden lg:flex items-center gap-6">
      <NavLink to="/" end className={linkStyle}>Home</NavLink>
      <NavLink to="/products" className={linkStyle}>Shop</NavLink>
      <div className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={close}>
        <NavLink to="/categories" className={linkStyle}>
          Categories <i className="fa-solid fa-chevron-down text-[10px] ml-1"></i>
        </NavLink>
        {hover && (
          <div className="absolute top-full left-[-12px] pt-3 w-[220px]">
            <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
              <Link to="/categories" onClick={close} className={dropLink}>All Categories</Link>
              {menu.map(({ _id, name }) => (
                <Link key={_id} to={`/products?category=${_id}`} onClick={close} className={dropLink}>
                  {name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <NavLink to="/brands" className={linkStyle}>Brands</NavLink>
    </nav>
  );
};

export default MainLinks;
