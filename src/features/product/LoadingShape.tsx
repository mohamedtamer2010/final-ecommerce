"use client";

const block = "bg-gray-200";

const LoadingShape = () => (
  <div className="shell py-10 grid md:grid-cols-2 gap-10 animate-pulse">
    <div>
      <div className={`h-[420px] ${block} rounded-2xl`}></div>
      <div className="flex gap-3 mt-4">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className={`w-[80px] h-[80px] ${block} rounded-xl`}></div>)}
      </div>
    </div>
    <div className="flex flex-col gap-4">
      {["h-[20px] w-1/3", "h-[36px] w-2/3", "h-[20px] w-1/2"].map((size) => <div key={size} className={`${size} ${block} rounded-sm`}></div>)}
      <div className={`h-[120px] ${block} rounded-xl`}></div>
      <div className="flex gap-3"><div className={`h-[50px] flex-1 ${block} rounded-xl`}></div><div className={`h-[50px] flex-1 ${block} rounded-xl`}></div></div>
    </div>
  </div>
);

export default LoadingShape;
