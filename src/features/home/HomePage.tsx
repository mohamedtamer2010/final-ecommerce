"use client";

import { useCategoryList, useProductList } from "../../hooks/useCatalog";
import ItemList from "../catalog/ItemList";
import Spinner from "../../ui/Spinner";
import SectionTitle from "../../ui/SectionTitle";
import HeroSlider from "./HeroSlider";
import Promises from "./Promises";
import CategoryCircles from "./CategoryCircles";
import OfferCards from "./OfferCards";
import Newsletter from "./Newsletter";

const HomePage = () => {
  const categories = useCategoryList();
  const products = useProductList({ limit: 40 });
  const categoryData = categories.data ?? [];

  return (
    <>
      <HeroSlider categories={categoryData} />
      <Promises />
      <CategoryCircles categories={categoryData} loading={categories.isLoading} />
      <OfferCards />
      <section className="shell py-8">
        <SectionTitle lead="Featured" accent="Products" link="/products" linkText="View All Products" />
        {products.isLoading ? <Spinner label="Loading products..." /> : <ItemList items={products.data?.data ?? []} />}
      </section>
      <Newsletter />
    </>
  );
};

export default HomePage;
