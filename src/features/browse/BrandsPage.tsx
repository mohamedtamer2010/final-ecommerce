"use client";

import { Link } from "@/lib/router";
import { useBrandList } from "../../hooks/useCatalog";
import PageHero from "../../ui/PageHero";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";

const BrandsPage = () => {
  const { data = [], isLoading, isError } = useBrandList();

  let content = (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
      {data.map(({ _id, name, image }) => (
        <Link key={_id} to={`/brands/${_id}`} className="group bg-white rounded-2xl border border-gray-100 p-4 text-center hover:shadow-xl hover:-translate-y-1 hover:border-purple-200 transition duration-300">
          <div className="h-[100px] rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
            <img src={image} alt={name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-300" />
          </div>
          <h3 className="font-semibold text-sm text-gray-800 mt-3 group-hover:text-purple-600">{name}</h3>
        </Link>
      ))}
    </div>
  );
  if (isLoading) content = <Spinner label="Loading brands..." />;
  if (isError) content = <EmptyState icon="fa-triangle-exclamation" title="Could not load brands" cta="Try Again" onClick={() => location.reload()} />;

  return (
    <>
      <PageHero tone="violet" icon="fa-tags" title="Top Brands" subtitle="Shop from your favorite brands" steps={[{ label: "Brands" }]} />
      <section className="shell py-10">{content}</section>
    </>
  );
};

export default BrandsPage;
