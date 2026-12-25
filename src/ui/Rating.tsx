"use client";

const starIcon = (rate, n) => {
  if (rate >= n) return "fa-solid fa-star";
  if (rate >= n - 0.5) return "fa-solid fa-star-half-stroke";
  return "fa-regular fa-star";
};

const Rating = ({ rate = 0, reviews, size = "text-xs" }: any) => (
  <div className={`flex items-center gap-1 ${size}`}>
    <div className="flex text-amber-400">
      {[1, 2, 3, 4, 5].map((n) => <i key={n} className={starIcon(rate, n)}></i>)}
    </div>
    <span className="text-gray-500">
      {Number(rate || 0).toFixed(1)}
      {reviews !== undefined ? ` (${reviews})` : ""}
    </span>
  </div>
);

export default Rating;
