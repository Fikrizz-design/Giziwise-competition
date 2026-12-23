"use client";
import dynamic from "next/dynamic";

// aplikasi memakai localStorage, jadi dirender di browser saja
const Shell = dynamic(() => import("@/components/shell"), { ssr: false, loading: () => <div className="splash" /> });
export default function AppLayout({ children }: { children: React.ReactNode }) { return <Shell>{children}</Shell> }
