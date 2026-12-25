"use client";

import { Link } from "@/lib/router";

const SectionTitle = ({ lead, accent, link, linkText }: any) => (
  <div className="flex items-center justify-between mb-7">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-brand pl-3">
      {lead} <span className="text-brand">{accent}</span>
    </h2>
    {link ? (
      <Link to={link} className="text-sm font-semibold text-brand hover:text-brand-dark flex items-center gap-2">
        {linkText} <i className="fa-solid fa-arrow-right text-xs"></i>
      </Link>
    ) : null}
  </div>
);

export default SectionTitle;
