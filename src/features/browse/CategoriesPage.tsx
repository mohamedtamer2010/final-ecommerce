"use client";

import { Link } from "@/lib/router";
import { useCategoryList } from "../../hooks/useCatalog";
import PageHero from "../../ui/PageHero";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";

const CategoryTile = ({ category }: any) => (
  <Link to={`/categories/${category._id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300">
    <div className="h-[180px] bg-gray-50 overflow-hidden">
      <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
    </div>
    <div className="p-4 text-center">
      <h3 className="font-bold text-gray-800 group-hover:text-brand transition">{category.name}</h3>
      <p className="text-xs text-brand font-semibold mt-1 opacity-0 group-hover:opacity-100 transition">View Subcategories <i className="fa-solid fa-arrow-right ml-1"></i></p>
    </div>
  </Link>
);

const CategoriesPage = () => {
  const { data = [], isLoading, isError } = useCategoryList();

  const content = isLoading ? (
    <Spinner label="Loading categories..." />
  ) : isError ? (
    <EmptyState icon="fa-triangle-exclamation" title="Could not load categories" cta="Try Again" onClick={() => location.reload()} />
  ) : (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
      {data.map((category) => <CategoryTile key={category._id} category={category} />)}
    </div>
  );

  return (
    <>
      <PageHero icon="fa-layer-group" title="All Categories" subtitle="Browse our wide range of product categories" steps={[{ label: "Categories" }]} />
      <section className="shell py-10">{content}</section>
    </>
  );
};

export default CategoriesPage;
