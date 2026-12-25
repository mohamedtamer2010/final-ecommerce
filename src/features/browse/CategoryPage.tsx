"use client";

import { Link, useParams } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { getCategory, getCategorySubs } from "../../lib/endpoints";
import { useProductList } from "../../hooks/useCatalog";
import PageHero from "../../ui/PageHero";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import ItemList from "../catalog/ItemList";

const SubTile = ({ sub }: any) => (
  <Link to={`/subcategories/${sub._id}`} className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-green-200 transition">
    <span className="w-[44px] h-[44px] rounded-xl bg-green-50 text-brand flex items-center justify-center mb-4 group-hover:bg-brand group-hover:text-white transition">
      <i className="fa-solid fa-folder"></i>
    </span>
    <h3 className="font-bold text-gray-800 group-hover:text-brand transition">{sub.name}</h3>
    <p className="text-xs text-brand font-semibold mt-2 opacity-0 group-hover:opacity-100 transition">Browse Products <i className="fa-solid fa-arrow-right ml-1"></i></p>
  </Link>
);

const CategoryPage = () => {
  const { id } = useParams();
  const info = useQuery({ queryKey: ["category-one", id], queryFn: () => getCategory(id) });
  const subs = useQuery({ queryKey: ["category-subs", id], queryFn: () => getCategorySubs(id) });
  const products = useProductList({ "category[in]": [id], limit: 20 });

  const name = info.data?.name;
  const subList = subs.data ?? [];
  const items = products.data?.data ?? [];
  const total = products.data?.results ?? 0;

  return (
    <>
      <PageHero
        icon="fa-layer-group"
        image={info.data?.image}
        title={name ?? "Loading..."}
        subtitle={name ? `Choose a subcategory to browse ${name} products` : "Choose a subcategory to browse products"}
        steps={[{ label: "Categories", to: "/categories" }, { label: name ?? "Loading..." }]}
      />
      <section className="shell py-10">
        <Link to="/categories" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand mb-6">
          <i className="fa-solid fa-arrow-left"></i> Back to Categories
        </Link>

        {subs.isLoading ? (
          <Spinner label="Loading subcategories..." />
        ) : (
          <>
            <h2 className="text-lg font-bold text-gray-800 mb-5">{subList.length} Subcategories in {name}</h2>
            {subList.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {subList.map((sub) => <SubTile key={sub._id} sub={sub} />)}
              </div>
            ) : (
              <p className="text-sm text-gray-500 bg-white rounded-xl border border-gray-100 p-6">This category has no subcategories yet.</p>
            )}
          </>
        )}

        <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-brand pl-3 mt-14 mb-7">Products in <span className="text-brand">{name}</span></h2>
        {products.isLoading ? (
          <Spinner label="Loading products..." />
        ) : items.length ? (
          <>
            <ItemList items={items} />
            {total > items.length && (
              <div className="text-center mt-8">
                <Link to={`/products?category=${id}`} className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-6 py-3 rounded-lg">
                  View All {total} Products <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
              </div>
            )}
          </>
        ) : (
          <EmptyState compact icon="fa-box-open" title="No Products Found" text="No products match this category yet." cta="View All Products" />
        )}
      </section>
    </>
  );
};

export default CategoryPage;
