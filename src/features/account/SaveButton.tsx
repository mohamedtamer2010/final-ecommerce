"use client";

const SaveButton = ({ busy, children }: any) => (
  <button type="submit" disabled={busy} className="h-[48px] px-8 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 w-fit">
    {busy ? <><i className="fa-solid fa-spinner fa-spin"></i> Saving...</> : children}
  </button>
);

export default SaveButton;
