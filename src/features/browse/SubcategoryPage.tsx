"use client";

import { Link, useParams } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { getCategory, getSubcategory } from "../../lib/endpoints";
import { useProductList } from "../../hooks/useCatalog";
import PageHero from "../../ui/PageHero";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import ItemList from "../catalog/ItemList";

const SubcategoryPage = () => {
  const { id } = useParams();
  const sub = useQuery({ queryKey: ["sub-one", id], queryFn: () => getSubcategory(id) });
  const products = useProductList({ subcategory: id, limit: 40 });

  const name = sub.data?.name;
  const parentId = sub.data?.category?._id ?? sub.data?.category;
  const parent = useQuery({ queryKey: ["category-one", parentId], queryFn: () => getCategory(parentId), enabled: !!parentId });
  const items = products.data?.data ?? [];

  const steps: { label: string; to?: string }[] = [{ label: "Categories", to: "/categories" }];
  if (parentId) steps.push({ label: parent.data?.name ?? "Category", to: `/categories/${parentId}` });
  steps.push({ label: name ?? "Loading..." });

  return (
    <>
      <PageHero icon="fa-folder-open" title={name ?? "Loading..."} subtitle={name ? `Browse ${name} products` : ""} steps={steps} />
      <section className="shell py-10">
        {parentId && (
          <Link to={`/categories/${parentId}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand mb-6">
            <i className="fa-solid fa-arrow-left"></i> Back to Subcategories
          </Link>
        )}
        {products.isLoading ? (
          <Spinner label="Loading products..." />
        ) : items.length ? (
          <>
            <p className="text-sm text-gray-500 mb-6">Showing <b className="text-gray-800">{items.length}</b> products</p>
            <ItemList items={items} />
          </>
        ) : (
          <EmptyState icon="fa-box-open" title="No Products Found" text="No products match your current filters." cta="View All Products" />
        )}
      </section>
    </>
  );
};

export default SubcategoryPage;
