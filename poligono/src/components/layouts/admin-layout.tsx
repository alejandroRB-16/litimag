"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronRight, LogOut, Menu, X } from "lucide-react";
import { adminNavigation, sectionIcons } from "@/constants/navigation";
import { routes } from "@/lib/routes";

export function AdminLayout({
  currentPath,
  children,
}: {
  currentPath: string;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const sections = [...new Set(adminNavigation.map((route) => route.section))];
  const currentRoute = routes.find((route) => route.path === currentPath);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto bg-slate-950 px-4 py-5 text-white transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2">
          <Link href="/dashboardAdmin" prefetch={false} className="flex items-center gap-3">
            <img src="/images/LogoPoligono.webp" alt="Logo de LITIMAG" className="h-10 w-10 rounded-full object-cover" />
            <span className="text-sm font-bold leading-tight">LITIMAG<br />ADMINISTRACIÓN</span>
          </Link>
          <button type="button" onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden" aria-label="Cerrar menú">
            <X size={18} />
          </button>
        </div>
        <nav className="mt-8 space-y-6" aria-label="Navegación administrativa">
          {sections.map((section) => {
            const Icon = sectionIcons[section];
            return (
              <section key={section}>
                <h2 className="mb-2 flex items-center gap-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {Icon && <Icon size={14} />}{section}
                </h2>
                <div className="space-y-1">
                  {adminNavigation.filter((route) => route.section === section).map((route) => (
                    <Link
                      key={route.path}
                      href={route.path}
                      prefetch={false}
                      onClick={() => setMenuOpen(false)}
                      aria-current={currentPath === route.path ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${currentPath === route.path ? "bg-blue-600 font-semibold text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                    >
                      {route.title}
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </nav>
        <div className="mt-8 border-t border-white/10 pt-4">
          <Link href="/" prefetch={false} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/10 hover:text-white">
            <ChevronRight size={16} /> Abrir sitio público
          </Link>
        </div>
      </aside>

      {menuOpen && <button className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Abrir menú">
              <Menu size={20} />
            </button>
            <p className="truncate text-sm font-semibold text-slate-500">
              Administración <ChevronRight className="mx-1 inline" size={14} /> {currentRoute?.section}
            </p>
          </div>
          <div className="relative flex items-center gap-2">
            <button type="button" onClick={() => setNotificationsOpen((open) => !open)} className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Notificaciones de demostración" aria-expanded={notificationsOpen}>
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
            </button>
            {notificationsOpen && <div className="absolute right-0 top-12 z-30 w-64 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-lg"><p className="font-bold">Notificaciones</p><p className="mt-2 leading-5 text-slate-500">Tienes solicitudes de afiliación pendientes de revisión.</p><Link href="/afiliaciones" prefetch={false} onClick={() => setNotificationsOpen(false)} className="mt-3 inline-block font-semibold text-blue-700">Revisar solicitudes</Link></div>}
            <span className="hidden text-sm font-semibold text-slate-700 sm:block">Administrador</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-black text-blue-700">A</span>
            <Link href="/login" prefetch={false} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Cerrar sesión de demostración"><LogOut size={17} /></Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
