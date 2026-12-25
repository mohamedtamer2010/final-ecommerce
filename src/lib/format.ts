export type Product = {
  _id?: string;
  id?: string;
  title?: string;
  imageCover?: string;
  price?: number;
  priceAfterDiscount?: number;
  ratingsAverage?: number;
  ratingsQuantity?: number;
  quantity?: number;
  category?: { _id: string; name: string };
  brand?: { _id: string; name: string };
  [key: string]: any;
};

export const egp = (n?: number | null): string => `${Number(n ?? 0).toLocaleString("en-US")} EGP`;

export const salePrice = (p?: Product | null): number => p?.priceAfterDiscount || p?.price || 0;

export const offPercent = (p?: Product | null): number =>
  p?.priceAfterDiscount && p?.price ? Math.round(((p.price - p.priceAfterDiscount) / p.price) * 100) : 0;

export const clip = (text = "", max = 6): string => {
  const words = text.split(" ");
  return words.length > max ? `${words.slice(0, max).join(" ")}...` : text;
};

export const idOf = (p?: { _id?: string; id?: string } | null): string | undefined => p?._id ?? p?.id;

export const shortDate = (value: string | number | Date): string =>
  new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

export const pickProduct = ({
  title,
  imageCover,
  price,
  priceAfterDiscount,
  ratingsAverage,
  ratingsQuantity,
  quantity,
  category,
  brand,
  ...rest
}: Product): Product => ({
  _id: idOf(rest),
  title,
  imageCover,
  price,
  priceAfterDiscount,
  ratingsAverage,
  ratingsQuantity,
  quantity,
  category: category && { _id: category._id, name: category.name },
  brand: brand && { _id: brand._id, name: brand.name },
});
