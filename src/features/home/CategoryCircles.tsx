"use client";

import { Link } from "@/lib/router";
import Spinner from "../../ui/Spinner";
import SectionTitle from "../../ui/SectionTitle";

const CategoryCircles = ({ categories, loading }: any) => (
  <section className="shell py-8">
    <SectionTitle lead="Shop By" accent="Category" link="/categories" linkText="View All Categories" />
    {loading ? (
      <Spinner label="Loading categories..." />
    ) : (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
        {categories.map(({ _id, name, image }) => (
          <Link key={_id} to={`/categories/${_id}`} className="group bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition">
            <div className="w-[88px] h-[88px] mx-auto rounded-full overflow-hidden bg-gray-50 mb-3">
              <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
            </div>
            <h3 className="font-semibold text-sm text-gray-800 group-hover:text-brand">{name}</h3>
          </Link>
        ))}
      </div>
    )}
  </section>
);

export default CategoryCircles;
