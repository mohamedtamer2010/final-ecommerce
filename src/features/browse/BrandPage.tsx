"use client";

import { Link, useParams } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { getBrand } from "../../lib/endpoints";
import { useProductList } from "../../hooks/useCatalog";
import PageHero from "../../ui/PageHero";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import ItemList from "../catalog/ItemList";

const BrandPage = () => {
  const { id } = useParams();
  const brand = useQuery({ queryKey: ["brand-one", id], queryFn: () => getBrand(id) });
  const products = useProductList({ brand: id, limit: 40 });
  const name = brand.data?.name;
  const items = products.data?.data ?? [];

  return (
    <>
      <PageHero
        tone="violet"
        icon="fa-tag"
        image={brand.data?.image}
        title={name ?? "Loading..."}
        subtitle={name ? `Shop ${name} products` : ""}
        steps={[{ label: "Brands", to: "/brands" }, { label: name ?? "Loading..." }]}
      />
      <section className="shell py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500"><i className="fa-solid fa-filter mr-1"></i> Active Filters:</span>
            {name && <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-purple-50 text-purple-600"><i className="fa-solid fa-tag mr-1"></i> {name}</span>}
            <Link to="/products" className="text-xs text-gray-500 underline hover:text-red-500">Clear all</Link>
          </div>
          {products.data && <p className="text-sm text-gray-500">Showing <b className="text-gray-800">{items.length}</b> products</p>}
        </div>
        {products.isLoading ? (
          <Spinner label="Loading products..." />
        ) : items.length ? (
          <ItemList items={items} />
        ) : (
          <EmptyState icon="fa-box-open" title="No Products Found" text="No products match your current filters." cta="Browse Brands" href="/brands" />
        )}
      </section>
    </>
  );
};

export default BrandPage;
