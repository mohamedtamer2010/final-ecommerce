"use client";

import { useState } from "react";

const quickRanges = [
  { text: "Under 500", max: "500" },
  { text: "Under 1K", max: "1000" },
  { text: "Under 5K", max: "5000" },
  { text: "Under 10K", max: "10000" },
];

const Card = ({ heading, clearable, onClear, children }: any) => (
  <div className="bg-white rounded-xl border border-gray-100 p-5">
    <div className="flex items-center justify-between mb-4">
      <h4 className="font-bold text-gray-800">{heading}</h4>
      {clearable ? <button onClick={onClear} className="text-xs text-brand font-semibold cursor-pointer">Clear</button> : null}
    </div>
    {children}
  </div>
);

const CheckList = ({ options, chosen, onFlip }: any) => (
  <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto thin-scroll pr-1">
    {options.map(({ _id, name }) => (
      <label key={_id} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer hover:text-brand">
        <input type="checkbox" checked={chosen.includes(_id)} onChange={() => onFlip(_id)} className="w-[16px] h-[16px] accent-green-600" />
        {name}
      </label>
    ))}
  </div>
);

const numberBox = "w-full h-[40px] mt-1 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-brand";

const SidePanel = ({ categories, brands, filters, onFlipCategory, onFlipBrand, onRange, onClearCategories, onClearBrands }: any) => {
  const [low, setLow] = useState(filters.min);
  const [high, setHigh] = useState(filters.max);

  const applyRange = (a, b) => {
    setLow(a);
    setHigh(b);
    onRange(a, b);
  };

  return (
    <aside className="flex flex-col gap-5">
      <Card heading="Categories" clearable={filters.categories.length > 0} onClear={onClearCategories}>
        <CheckList options={categories} chosen={filters.categories} onFlip={onFlipCategory} />
      </Card>

      <Card heading="Price Range" clearable={!!(filters.min || filters.max)} onClear={() => applyRange("", "")}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400">Min (EGP)</label>
            <input type="number" min="0" value={low} onChange={(e) => setLow(e.target.value)} placeholder="0" className={numberBox} />
          </div>
          <div>
            <label className="text-xs text-gray-400">Max (EGP)</label>
            <input type="number" min="0" value={high} onChange={(e) => setHigh(e.target.value)} placeholder="No limit" className={numberBox} />
          </div>
        </div>
        <button onClick={() => onRange(low, high)} className="w-full mt-3 h-[38px] rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">Apply</button>
        <div className="flex flex-wrap gap-2 mt-3">
          {quickRanges.map(({ text, max }) => {
            const on = filters.max === max && !filters.min;
            return (
              <button
                key={text}
                onClick={() => applyRange("", max)}
                className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition ${on ? "bg-brand text-white border-brand" : "border-gray-200 text-gray-600 hover:border-brand hover:text-brand"}`}
              >
                {text}
              </button>
            );
          })}
        </div>
      </Card>

      <Card heading="Brands" clearable={filters.brands.length > 0} onClear={onClearBrands}>
        <CheckList options={brands} chosen={filters.brands} onFlip={onFlipBrand} />
      </Card>
    </aside>
  );
};

export default SidePanel;
