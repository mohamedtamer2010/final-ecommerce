"use client";

import type { ReactNode } from "react";
import { Navigate, useLocation } from "@/lib/router";
import { useSession } from "../providers/SessionProvider";

export const MembersOnly = ({ children }: { children: ReactNode }) => {
  const { isAuthed } = useSession();
  const { pathname } = useLocation();
  return isAuthed ? <>{children}</> : <Navigate replace to={`/login?redirect=${encodeURIComponent(pathname)}`} />;
};

export const VisitorsOnly = ({ children }: { children: ReactNode }) => {
  const { isAuthed } = useSession();
  const { search } = useLocation();
  const back = new URLSearchParams(search).get("redirect") ?? "/";
  return isAuthed ? <Navigate replace to={back} /> : <>{children}</>;
};
