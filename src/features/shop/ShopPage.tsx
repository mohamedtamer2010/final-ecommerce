"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@/lib/router";
import { useBrandList, useCategoryList, useProductList } from "../../hooks/useCatalog";
import useShopQuery from "./useShopQuery";
import PageHero from "../../ui/PageHero";
import Pager from "../../ui/Pager";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import ItemList from "../catalog/ItemList";
import SidePanel from "../catalog/SidePanel";

const sortOptions = {
  "": "Relevance",
  price: "Price: Low to High",
  "-price": "Price: High to Low",
  "-ratingsAverage": "Top Rated",
  "-sold": "Best Selling",
  "-createdAt": "Newest",
  title: "Name: A to Z",
};

const layouts = [
  { key: "grid", icon: "fa-table-cells-large" },
  { key: "list", icon: "fa-list" },
];

const nameIn = (list, id, fallback) => list.find((x) => x._id === id)?.name ?? fallback;

const ShopPage = () => {
  const searchMode = useLocation().pathname === "/search";
  const { filters, apiParams, change, flip, replace } = useShopQuery(searchMode);
  const { data: categories = [] } = useCategoryList();
  const { data: brands = [] } = useBrandList();
  const { data, isLoading, isFetching, isError } = useProductList(apiParams);
  const [layout, setLayout] = useState("grid");
  const [draft, setDraft] = useState(filters.q);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    setDraft(filters.q);
  }, [filters.q]);

  const items = data?.data ?? [];
  const found = data?.results ?? 0;
  const { q, min, max, sub } = filters;
  const catName = (id) => nameIn(categories, id, "Category");

  const chips = [];
  if (q) chips.push({ text: `"${q}"`, icon: "fa-magnifying-glass", off: () => change({ q: "" }) });
  filters.categories.forEach((id) => chips.push({ text: catName(id), icon: "fa-folder", off: () => flip("category", filters.categories, id) }));
  filters.brands.forEach((id) => chips.push({ text: nameIn(brands, id, "Brand"), icon: "fa-tag", violet: true, off: () => flip("brand", filters.brands, id) }));
  if (sub) chips.push({ text: "Subcategory", icon: "fa-layer-group", off: () => change({ subcategory: "" }) });
  if (min || max) chips.push({ text: `${min || 0} - ${max || "∞"} EGP`, icon: "fa-money-bill", off: () => change({ min: "", max: "" }) });

  const hero = (() => {
    if (searchMode) {
      return {
        icon: "fa-magnifying-glass",
        title: q ? `Search Results for "${q}"` : "Search Products",
        subtitle: `We found ${found} products for you`,
        steps: [{ label: "Search Results" }],
      };
    }
    if (filters.categories.length === 1 && !filters.brands.length) {
      const id = filters.categories[0];
      return {
        icon: "fa-layer-group",
        image: categories.find((c) => c._id === id)?.image,
        title: catName(id),
        subtitle: `Browse products in ${catName(id)}`,
        steps: [{ label: "Categories", to: "/categories" }, { label: catName(id) }],
      };
    }
    return { icon: "fa-box-open", title: "All Products", subtitle: "Explore our complete product collection", steps: [{ label: "All Products" }] };
  })();

  const goToPage = (n) => {
    change({ page: n });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  let body;
  if (isLoading) body = <Spinner label={searchMode ? "Searching products..." : "Loading products..."} />;
  else if (isError) body = <EmptyState icon="fa-triangle-exclamation" title="Could not load products" text="Please check your connection and try again." cta="Try Again" onClick={() => location.reload()} />;
  else if (!items.length) body = <EmptyState icon="fa-box-open" title="No Products Found" text="Try adjusting your search or filters to find what you're looking for." cta="Clear Filters" onClick={() => replace({})} />;
  else
    body = (
      <>
        <div className={searchMode && layout === "grid" ? "[&>div]:xl:grid-cols-4" : ""}>
          <ItemList items={items} rows={layout === "list"} />
        </div>
        <Pager current={filters.page} total={data?.metadata?.numberOfPages ?? 1} onPick={goToPage} />
      </>
    );

  return (
    <>
      <PageHero {...hero} />
      <section className="shell py-10">
        {searchMode && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              change({ q: draft.trim() });
            }}
            className="relative mb-8 max-w-[640px]"
          >
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-[17px] text-gray-400"></i>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Search for products..." className="w-full h-[52px] rounded-xl bg-white border border-gray-200 pl-[48px] pr-[120px] outline-none focus:border-brand" />
            <button className="absolute right-[6px] top-[6px] h-[40px] px-5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">Search</button>
          </form>
        )}

        <div className={searchMode ? "grid lg:grid-cols-[260px_1fr] gap-8" : ""}>
          {searchMode && (
            <>
              <button onClick={() => setPanelOpen((v) => !v)} className="lg:hidden h-[44px] rounded-lg border border-gray-200 bg-white font-semibold text-sm cursor-pointer">
                <i className="fa-solid fa-sliders mr-2"></i> {panelOpen ? "Hide" : "Show"} Filters
              </button>
              <div className={`${panelOpen ? "block" : "hidden"} lg:block`}>
                <SidePanel
                  key={`${min}-${max}`}
                  categories={categories}
                  brands={brands}
                  filters={filters}
                  onFlipCategory={(id) => flip("category", filters.categories, id)}
                  onFlipBrand={(id) => flip("brand", filters.brands, id)}
                  onRange={(a, b) => change({ min: a, max: b })}
                  onClearCategories={() => change({ category: "" })}
                  onClearBrands={() => change({ brand: "" })}
                />
              </div>
            </>
          )}

          <div>
            {chips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-sm text-gray-500 flex items-center gap-2 mr-1"><i className="fa-solid fa-filter"></i> Active Filters:</span>
                {chips.map((chip) => (
                  <span key={chip.text} className={`text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2 ${chip.violet ? "bg-purple-50 text-purple-600" : "bg-green-50 text-brand"}`}>
                    <i className={`fa-solid ${chip.icon}`}></i> {chip.text}
                    <button onClick={chip.off} className="cursor-pointer hover:opacity-70"><i className="fa-solid fa-xmark"></i></button>
                  </span>
                ))}
                <button onClick={() => replace(searchMode && q ? { q } : {})} className="text-xs text-gray-500 underline cursor-pointer hover:text-red-500">Clear all</button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm text-gray-500">
                Showing <b className="text-gray-800">{items.length}</b> of <b className="text-gray-800">{found}</b> products
                {isFetching && !isLoading && <i className="fa-solid fa-spinner fa-spin ml-2 text-brand"></i>}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex bg-white border border-gray-200 rounded-lg p-1">
                  {layouts.map(({ key, icon }) => (
                    <button key={key} onClick={() => setLayout(key)} className={`w-[34px] h-[30px] rounded-md cursor-pointer ${layout === key ? "bg-brand text-white" : "text-gray-500"}`}>
                      <i className={`fa-solid ${icon} text-sm`}></i>
                    </button>
                  ))}
                </div>
                <label className="text-sm text-gray-500">Sort by:</label>
                <select value={filters.sort} onChange={(e) => change({ sort: e.target.value })} className="h-[40px] rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand cursor-pointer">
                  {Object.entries(sortOptions).map(([value, text]) => <option key={text} value={value}>{text}</option>)}
                </select>
              </div>
            </div>

            {body}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;
