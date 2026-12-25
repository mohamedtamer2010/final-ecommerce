"use client";

const grades = [
  { text: "", color: "bg-gray-200" },
  { text: "Weak", color: "bg-red-500" },
  { text: "Fair", color: "bg-orange-400" },
  { text: "Good", color: "bg-yellow-400" },
  { text: "Strong", color: "bg-green-500" },
];

const checks = [
  (v) => v.length >= 8,
  (v) => /[A-Z]/.test(v) && /[a-z]/.test(v),
  (v) => /[0-9]/.test(v),
  (v) => /[^A-Za-z0-9]/.test(v),
];

const StrengthBar = ({ value }: any) => {
  if (!value) return null;
  const score = checks.filter((test) => test(value)).length;
  const { text, color } = grades[score];
  return (
    <div className="flex items-center gap-3 mt-2">
      <div className="flex-1 grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((n) => <span key={n} className={`h-[5px] rounded-full ${n <= score ? color : "bg-gray-200"}`}></span>)}
      </div>
      <span className="text-xs font-semibold text-gray-500 w-[48px] text-right">{text}</span>
    </div>
  );
};

export default StrengthBar;
