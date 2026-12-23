"use client";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";

// awalan /app dipasang di sini supaya halaman cukup menulis "/foto", dst.
const P = (t: string) => "/app" + (t === "/" ? "" : t);
export const Link = ({ to, ...r }: any) => <NextLink href={P(to)} {...r} />;
export const useNavigate = () => { const r = useRouter(); return (to: string) => r.push(P(to)) };
export function NavLink({ to, end, className, children, ...r }: any) {
  const a = usePathname() === P(to.split("?")[0]);
  return <NextLink href={P(to)} className={typeof className === "function" ? className({ isActive: a }) : className} {...r}>{typeof children === "function" ? children({ isActive: a }) : children}</NextLink>;
}
