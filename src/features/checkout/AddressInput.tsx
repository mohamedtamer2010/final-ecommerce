"use client";

const AddressInput = ({ field, error, label, icon, placeholder, multiline, onFocus }: any) => {
  const border = error ? "border-red-400" : "border-gray-200 focus:border-brand";
  const props = { ...field, onFocus, placeholder };
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700">{label} <span className="text-red-500">*</span></label>
      <div className="relative mt-2">
        <i className={`fa-solid ${icon} absolute left-4 top-[15px] text-gray-400 text-sm`}></i>
        {multiline ? (
          <textarea rows={3} {...props} className={`w-full rounded-xl border bg-white pl-[42px] pr-4 py-3 text-sm outline-none resize-none transition ${border}`} />
        ) : (
          <input {...props} className={`w-full h-[48px] rounded-xl border bg-white pl-[42px] pr-4 text-sm outline-none transition ${border}`} />
        )}
      </div>
      {error && <p className="text-xs text-red-500 mt-1"><i className="fa-solid fa-circle-exclamation mr-1"></i>{error}</p>}
    </div>
  );
};

export default AddressInput;
