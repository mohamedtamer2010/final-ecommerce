"use client";

const base = "w-[40px] h-[40px] rounded-lg flex items-center justify-center text-sm font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";
const arrow = `${base} border border-gray-200 bg-white hover:border-brand`;

const Pager = ({ current, total, onPick }: any) => {
  if (!total || total < 2) return null;
  const numbers = [...Array(total).keys()].map((i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button disabled={current === 1} onClick={() => onPick(current - 1)} className={arrow}>
        <i className="fa-solid fa-chevron-left text-xs"></i>
      </button>
      {numbers.map((n) => {
        const look = n === current
          ? "bg-brand text-white shadow-md"
          : "bg-white border border-gray-200 text-gray-700 hover:border-brand hover:text-brand";
        return (
          <button key={n} onClick={() => onPick(n)} className={`${base} ${look}`}>
            {n}
          </button>
        );
      })}
      <button disabled={current === total} onClick={() => onPick(current + 1)} className={arrow}>
        <i className="fa-solid fa-chevron-right text-xs"></i>
      </button>
    </div>
  );
};

export default Pager;
