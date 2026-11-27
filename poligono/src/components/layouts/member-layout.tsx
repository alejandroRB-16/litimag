"use client";

import Link from "next/link";
import { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { memberNavigation } from "@/constants/navigation";
import { sectionIcons } from "@/constants/navigation";

export function MemberLayout({
  currentPath,
  children,
}: {
  currentPath: string;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-white px-4 py-5 shadow-xl transition-transform lg:translate-x-0 lg:border-r lg:border-slate-200 lg:shadow-none ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2">
          <Link href="/dashboard" prefetch={false} className="flex items-center gap-3 font-bold">
            <img src="/images/LogoPoligono.webp" alt="Logo de LITIMAG" className="h-10 w-10 rounded-full object-cover" />
            <span className="text-sm leading-tight">LITIMAG<br />LIGA DE TIRO</span>
          </Link>
          <button type="button" onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Cerrar menú">
            <X size={18} />
          </button>
        </div>
        <p className="mb-2 mt-9 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Mi espacio</p>
        <nav className="space-y-1" aria-label="Navegación de miembro">
          {memberNavigation.map((route) => {
            const Icon = sectionIcons[route.section] ?? sectionIcons.General;
            return (
              <Link
                key={route.path}
                href={route.path}
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                aria-current={currentPath === route.path ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${currentPath === route.path ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
              >
                <Icon size={17} />{route.title}
              </Link>
            );
          })}
        </nav>
        <div className="mt-8 border-t border-slate-200 pt-4">
          <Link href="/" prefetch={false} className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Volver al sitio público</Link>
        </div>
      </aside>
      {menuOpen && <button className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Abrir menú">
              <Menu size={20} />
            </button>
            <span className="text-sm font-semibold text-slate-600">Mi cuenta</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-semibold text-slate-700 sm:block">Camila Ríos</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-black text-blue-700">CR</span>
            <Link href="/login" prefetch={false} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Salir de la demostración"><LogOut size={17} /></Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
