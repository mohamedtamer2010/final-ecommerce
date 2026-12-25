"use client";

// Compatibility layer: keeps the React Router-style API the components use,
// backed by Next.js navigation hooks.
import { useCallback, useEffect, type ReactNode } from "react";
import NextLink from "next/link";
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from "next/navigation";

export const useParams = <T extends Record<string, string> = Record<string, string>>() =>
  useNextParams() as T;

type LinkProps = Omit<React.ComponentProps<typeof NextLink>, "href"> & { to?: string; href?: string };

export const Link = ({ to, href, ...rest }: LinkProps) => <NextLink href={(to ?? href) as string} {...rest} />;

type NavLinkProps = Omit<LinkProps, "className" | "children"> & {
  end?: boolean;
  className?: string | ((state: { isActive: boolean }) => string);
  children?: ReactNode | ((state: { isActive: boolean }) => ReactNode);
};

export const NavLink = ({ to, end, className, children, ...rest }: NavLinkProps) => {
  const pathname = usePathname();
  const target = (to ?? "") as string;
  const isActive = end ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
  const cls = typeof className === "function" ? className({ isActive }) : className;
  const content = typeof children === "function" ? children({ isActive }) : children;
  return (
    <NextLink href={target} className={cls} aria-current={isActive ? "page" : undefined} {...rest}>
      {content}
    </NextLink>
  );
};

type NavigateTo = string | number;

export const useNavigate = () => {
  const router = useRouter();
  return useCallback(
    (to: NavigateTo, opts?: { replace?: boolean }) => {
      if (typeof to === "number") {
        if (to < 0) router.back();
        else router.forward();
        return;
      }
      if (opts?.replace) router.replace(to);
      else router.push(to);
    },
    [router]
  );
};

export const Navigate = ({ to, replace = true }: { to: string; replace?: boolean }) => {
  const router = useRouter();
  useEffect(() => {
    if (replace) router.replace(to);
    else router.push(to);
  }, [to, replace, router]);
  return null;
};

export const useSearchParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const current = useNextSearchParams();
  const params = new URLSearchParams(current.toString());
  const setParams = useCallback(
    (next: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams)) => {
      const value =
        typeof next === "function"
          ? next(new URLSearchParams(current.toString()))
          : next instanceof URLSearchParams
            ? next
            : new URLSearchParams(next);
      const query = value.toString();
      router.replace(query ? `${pathname}?${query}` : pathname);
    },
    [current, pathname, router]
  );
  return [params, setParams] as const;
};

export const useLocation = () => {
  const pathname = usePathname();
  const current = useNextSearchParams();
  const query = current.toString();
  return { pathname, search: query ? `?${query}` : "", hash: "", state: null, key: "default" };
};
