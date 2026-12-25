import { useMemo } from "react";
import { useSearchParams } from "@/lib/router";

const asList = (raw) => (raw ? raw.split(",").filter(Boolean) : []);
const isBlank = (v) => v === "" || v == null || (Array.isArray(v) && v.length === 0);

export default function useShopQuery(searchMode) {
  const [params, setParams] = useSearchParams();

  const filters = {
    q: params.get("q") ?? "",
    page: Number(params.get("page") ?? 1),
    sort: params.get("sort") ?? "",
    categories: asList(params.get("category")),
    brands: asList(params.get("brand")),
    sub: params.get("subcategory") ?? "",
    min: params.get("min") ?? "",
    max: params.get("max") ?? "",
  };

  const apiParams = useMemo(() => {
    const { q, page, sort, categories, brands, sub, min, max } = filters;
    const out = { page, limit: searchMode ? 20 : 40 };
    const add = (key, value) => !isBlank(value) && (out[key] = value);
    add("keyword", q);
    add("sort", sort);
    add("category[in]", categories);
    if (brands.length === 1) (out as any).brand = brands[0];
    if (brands.length > 1) out["brand[in]"] = brands;
    add("subcategory", sub);
    add("price[gte]", min);
    add("price[lte]", max);
    return out;
  }, [params.toString(), searchMode]);

  const change = (patch) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      if (isBlank(value)) next.delete(key);
      else next.set(key, [].concat(value).join(","));
    }
    if (!Object.hasOwn(patch, "page")) next.delete("page");
    setParams(next);
  };

  const flip = (key, list, id) => change({ [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] });

  return { filters, apiParams, change, flip, replace: setParams };
}
