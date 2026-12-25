"use client";

const looks = {
  desktop: {
    form: "hidden lg:flex flex-1 max-w-[420px] relative",
    input: "w-full h-[46px] rounded-full bg-gray-50 border border-gray-200 pl-5 pr-[56px] text-sm outline-none focus:border-brand focus:bg-white transition",
    button: "absolute right-[5px] top-[5px] w-[36px] h-[36px] rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center cursor-pointer",
    hint: "Search for products, brands and more...",
  },
  mobile: {
    form: "relative",
    input: "w-full h-[44px] rounded-full bg-gray-50 border border-gray-200 pl-5 pr-[52px] text-sm outline-none focus:border-brand",
    button: "absolute right-[4px] top-[4px] w-[36px] h-[36px] rounded-full bg-brand text-white cursor-pointer",
    hint: "Search for products...",
  },
};

const SearchBox = ({ value, onChange, onSubmit, mobile = false }: any) => {
  const look = looks[mobile ? "mobile" : "desktop"];
  return (
    <form onSubmit={onSubmit} className={look.form}>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={look.hint} className={look.input} />
      <button className={look.button}>
        <i className="fa-solid fa-magnifying-glass text-sm"></i>
      </button>
    </form>
  );
};

export default SearchBox;
