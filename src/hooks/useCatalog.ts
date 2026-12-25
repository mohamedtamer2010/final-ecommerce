import { useQuery } from "@tanstack/react-query";
import { getBrands, getCategories, getProduct, getProducts } from "../lib/endpoints";

const TEN_MIN = 600000;

export const useCategoryList = () =>
  useQuery({ queryKey: ["category-list"], queryFn: getCategories, staleTime: TEN_MIN });

export const useBrandList = () => useQuery({ queryKey: ["brand-list"], queryFn: getBrands, staleTime: TEN_MIN });

export const useProductList = (params, enabled = true) =>
  useQuery({
    queryKey: ["product-list", params],
    queryFn: () => getProducts(params),
    placeholderData: (old) => old,
    enabled,
  });

export const useSingleProduct = (id) =>
  useQuery({ queryKey: ["single-product", id], queryFn: () => getProduct(id), enabled: !!id });
