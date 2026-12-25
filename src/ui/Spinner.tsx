"use client";

const Spinner = ({ label = "Loading...", page = false }: any) => (
  <div className={`flex flex-col items-center justify-center gap-3 text-gray-500 ${page ? "min-h-[60vh]" : "py-[80px]"}`}>
    <i className="fa-solid fa-spinner fa-spin text-[28px] text-brand"></i>
    <p className="text-sm">{label}</p>
  </div>
);

export default Spinner;
