"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { CloudSun, Gauge, Home, Map, Share2, Wrench } from "lucide-react";
import { circuits } from "../../data/circuits";
import { StoreProvider, useStore } from "./store";

const pages = [
  { href: "/", label: "Início", icon: Home },
  { href: "/clima", label: "Clima", icon: CloudSun },
  { href: "/telemetria", label: "Voltas", icon: Gauge },
  { href: "/mecanica", label: "Mecânica", icon: Wrench },
  { href: "/social", label: "Social", icon: Share2 },
  { href: "/mapa", label: "Mapa", icon: Map },
];

function Frame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { circuit, setCircuit } = useStore();
  const title = pages.find((p) => p.href === path)?.label ?? "Race Intelligence";

  return (
    <div className="min-h-screen md:pl-56">
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-[2000] flex border-t border-line bg-surface md:inset-y-0 md:right-auto md:w-56 md:flex-col md:gap-1 md:border-r md:border-t-0 md:p-3">
        <div className="hidden px-3 py-4 md:block">
          <p className="text-2xl font-black italic text-accent">W2V RACING</p>
          <p className="label">Moto1000GP</p>
        </div>
        {pages.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-3 text-[11px] font-semibold md:flex-none md:flex-row md:gap-3 md:rounded-xl md:px-3 md:text-sm ${path === href ? "text-accent md:bg-accent md:text-black" : "text-muted hover:text-white"}`}>
            <Icon size={20} />
            {label}
          </Link>
        ))}
        <Link href="/publico" className="mt-auto hidden px-3 py-2 text-sm text-muted underline md:block">Página pública</Link>
      </nav>

      <main className="mx-auto max-w-6xl space-y-5 p-4 pb-28 md:p-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label text-accent md:hidden">W2V Racing</p>
            <h1 className="text-3xl font-black">{title}</h1>
          </div>
          <label className="w-full sm:w-80">
            <span className="label">Autódromo</span>
            <select className="field mt-1" value={circuit.id} onChange={(e) => setCircuit(circuits.find((c) => c.id === e.target.value)!)}>
              {circuits.map((c) => <option key={c.id} value={c.id}>{c.city} · {c.name}</option>)}
            </select>
          </label>
        </header>
        {children}
      </main>
    </div>
  );
}

export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path === "/publico") return <>{children}</>;
  return (
    <StoreProvider>
      <Frame>{children}</Frame>
    </StoreProvider>
  );
}
