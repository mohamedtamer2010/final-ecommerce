"use client";

const SubmitButton = ({ busy, busyText = "Please wait...", children }: any) => (
  <button type="submit" disabled={busy} className="h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
    {busy ? <><i className="fa-solid fa-spinner fa-spin"></i> {busyText}</> : children}
  </button>
);

export default SubmitButton;
