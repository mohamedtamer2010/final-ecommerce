"use client";

import { Link, useParams } from "@/lib/router";
import { useProductList, useSingleProduct } from "../../hooks/useCatalog";
import { offPercent } from "../../lib/format";
import EmptyState from "../../ui/EmptyState";
import ItemList from "../catalog/ItemList";
import LoadingShape from "./LoadingShape";
import Gallery from "./Gallery";
import BuyBox from "./BuyBox";
import InfoTabs from "./InfoTabs";

const ProductPage = () => {
  const { id } = useParams();
  const { data: product, isLoading, isError } = useSingleProduct(id);
  const categoryId = product?.category?._id;
  const similar = useProductList({ "category[in]": [categoryId], limit: 10 }, !!categoryId);

  if (isLoading) return <LoadingShape />;
  if (isError || !product) {
    return <EmptyState icon="fa-box-open" title="Product not found" text="The product you are looking for does not exist." cta="Back to Shop" />;
  }

  const off = offPercent(product);
  const more = (similar.data?.data ?? []).filter((p) => p._id !== product._id).slice(0, 5);

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <nav className="shell py-4 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-brand">Home</Link> /
          <Link to="/products" className="hover:text-brand">Products</Link> /
          {product.category && (
            <>
              <Link to={`/categories/${product.category._id}`} className="hover:text-brand">{product.category.name}</Link> /
            </>
          )}
          <span className="text-gray-800 font-medium truncate max-w-[300px]">{product.title}</span>
        </nav>
      </div>

      <section key={id} className="shell py-10 grid md:grid-cols-[1fr_1.15fr] gap-10">
        <Gallery product={product} off={off} />
        <BuyBox product={product} off={off} />
      </section>

      <InfoTabs key={`tabs-${id}`} product={product} />

      {more.length > 0 && (
        <section className="shell pb-14">
          <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-brand pl-3 mb-7">You May Also <span className="text-brand">Like</span></h2>
          <ItemList items={more} />
        </section>
      )}
    </>
  );
};

export default ProductPage;
