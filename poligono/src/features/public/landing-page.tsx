"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useMockData } from "@/features/data/mock-data-provider";

const links = [
  ["Inicio", "#inicio"],
  ["Últimos torneos", "#ultimos-torneos"],
  ["Sobre nosotros", "#servicios"],
  ["Afiliación", "#afiliacion"],
  ["Contacto", "#contacto"],
] as const;

const services = [
  {
    title: "Alquiler de canchas",
    text: "Canchas equipadas para práctica, capacitación y entrenamiento deportivo.",
    image: "Alquiler.webp",
  },
  {
    title: "Cursos y certificaciones",
    text: "Instructores para cursos de tiro y certificaciones de uso y manejo.",
    image: "Cursos.webp",
  },
  {
    title: "Paintball recreativo",
    text: "Actividades para compartir en grupo con medidas de seguridad.",
    image: "Paintball.webp",
  },
];

const affiliationSteps = [
  {
    title: "Crea tu cuenta",
    text: "Regístrate en la plataforma LITIMAG para iniciar tu acercamiento a la liga.",
  },
  {
    title: "Solicita orientación",
    text: "Comunícate con LITIMAG para conocer los requisitos y pasos vigentes.",
  },
  {
    title: "Continúa tu proceso",
    text: "Sigue las indicaciones del equipo de la liga para completar tu afiliación.",
  },
];

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { database } = useMockData();
  const latestResults = [...database.tournamentResults]
    .sort((left, right) => right.date.localeCompare(left.date))
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-slate-950/45 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3 lg:px-8">
          <Link href="/" prefetch={false} className="flex shrink-0 items-center gap-3" aria-label="LITIMAG, inicio">
            <img src="/images/LogoPoligono.webp" alt="Logo de LITIMAG" className="h-12 w-12 rounded-full object-cover" />
            <span className="text-sm font-bold leading-tight">LITIMAG<br /><span className="font-medium text-white/75">Liga de Tiro del Magdalena</span></span>
          </Link>
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Navegación principal">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-white/85 transition hover:text-white">{label}</a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link href="/login/" prefetch={false} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500">
              Plataforma <ArrowRight size={16} />
            </Link>
          </div>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 lg:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950 px-5 py-4 lg:hidden">
            <nav className="grid gap-3" aria-label="Navegación móvil">
              {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="py-1 text-sm text-white/85">{label}</a>)}
              <Link href="/login/" prefetch={false} className="mt-2 rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-bold">Plataforma</Link>
            </nav>
          </div>
        )}
      </header>

      <section id="inicio" className="relative flex min-h-[720px] scroll-mt-12 items-center overflow-hidden bg-slate-950 pt-24 text-white">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" poster="/images/PaintballCollage.png">
          <source src="/videos/Video2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">Bienvenidos a la Liga de Tiro del Magdalena</p>
            <h1 className="text-5xl font-black leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">LITIMAG</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Tu destino para la práctica responsable del tiro deportivo y actividades recreativas de paintball en Santa Marta.
            </p>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-blue-300" /> Km 7 vía Santa Marta - Gaira</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-blue-300" /> Experiencia · Seguridad · Deporte</span>
            </div>
          </div>
        </div>
        <a href="#servicios" aria-label="Desplazarse a servicios" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/30 p-3 text-white/80 sm:block">
          <ChevronDown size={20} />
        </a>
      </section>

      <section id="servicios" className="scroll-mt-12 bg-slate-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="La liga" title="Conoce sobre nosotros" description="Conoce las actividades y experiencias que ofrece LITIMAG." light />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
                <div className="relative">
                  <img src={`/images/${service.image}`} alt={service.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute right-4 top-4 rounded-full bg-slate-950/75 px-3 py-1 text-sm font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="afiliacion" className="scroll-mt-12 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Haz parte de LITIMAG" title="Cómo afiliarse" description="Acércate a la Liga de Tiro del Magdalena y conoce cómo iniciar tu proceso de afiliación." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {affiliationSteps.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register/" prefetch={false} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500">
              Crear cuenta <ArrowRight size={16} />
            </Link>
            <a href="tel:+573137145823" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100">
              <Phone size={16} /> Contactar a la liga
            </a>
          </div>
        </div>
      </section>

      <section id="ultimos-torneos" className="scroll-mt-12 bg-slate-900 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Competencias" title="Últimos torneos" description="Resultados recientes de la comunidad LITIMAG." light />
          <p className="mt-3 text-xs text-slate-400">Datos de demostración hasta conectar la fuente oficial de resultados.</p>
          {latestResults.length ? (
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {latestResults.map((result) => (
                <article key={result.id} className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">{result.modality}</p>
                      <h3 className="mt-2 text-lg font-bold">{result.tournament}</h3>
                    </div>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 text-sm font-bold text-white">{result.score} pts</span>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs text-slate-400">Primer lugar</p>
                    <p className="mt-1 font-semibold">{result.winner}</p>
                    <time dateTime={result.date} className="mt-2 block text-xs text-slate-400">{formatDate(result.date)}</time>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-xl border border-dashed border-white/20 p-6 text-sm text-slate-300">Aún no hay resultados publicados.</p>
          )}
        </div>
      </section>

      <section id="ubicacion" className="scroll-mt-12 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Ven a visitarnos" title="¿Cómo llegar?" description="Encuentra fácilmente nuestras instalaciones en Santa Marta." />
          <div className="mt-10 grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2">
            <div className="space-y-6 bg-white p-7 sm:p-9">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Santa Marta, Colombia</span>
                <h3 className="mt-2 text-xl font-bold">Nuestra ubicación</h3>
                <p className="mt-1 text-sm text-slate-500">Te esperamos en el Km 7 vía Santa Marta - Gaira.</p>
              </div>
              {[
                ["Dirección", "Km 7 vía Santa Marta - Gaira, Santa Marta, Colombia"],
                ["En vehículo", "Aproximadamente 15 minutos desde el centro"],
                ["Transporte público", "Buses hacia Gaira, parada Km 7"],
                ["Estacionamiento", "Parqueadero gratuito disponible"],
              ].map(([label, text]) => (
                <div key={label} className="flex gap-4">
                  <span className="mt-0.5 text-blue-600"><MapPin size={19} /></span>
                  <div><h4 className="font-bold">{label}</h4><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
                </div>
              ))}
              <a href="https://maps.app.goo.gl/PwM28bXqQ1fteCgE9" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-700">
                Abrir en Google Maps <ArrowRight size={16} />
              </a>
            </div>
            <img src="/images/MapaPoligono.png" alt="Mapa de ubicación de LITIMAG en Santa Marta" className="min-h-72 w-full object-cover" />
          </div>
        </div>
      </section>

      <footer id="contacto" className="scroll-mt-12 bg-slate-950 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr] lg:px-8">
          <div>
            <Link href="/" prefetch={false} className="flex items-center gap-3 text-lg font-black">
              <img src="/images/LogoPoligono.webp" alt="" className="h-12 w-12 rounded-full object-cover" />
              LITIMAG
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">Liga de Tiro del Magdalena. Práctica deportiva responsable y actividades recreativas en Santa Marta.</p>
          </div>
          <div>
            <h3 className="font-bold">Contacto</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Km 7 vía Santa Marta - Gaira<br />Santa Marta, Colombia</p>
            <a href="tel:+573137145823" className="mt-3 inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white"><Phone size={15} /> +57 313 714 5823</a>
          </div>
          <div>
            <h3 className="font-bold">Plataforma</h3>
            <nav className="mt-3 grid justify-items-start gap-2 text-sm text-slate-400" aria-label="Enlaces de la plataforma">
              <Link href="/register/" prefetch={false} className="transition hover:text-white">Registro</Link>
              <Link href="/login/" prefetch={false} className="transition hover:text-white">Iniciar sesión</Link>
              <a href="#afiliacion" className="transition hover:text-white">Afiliación</a>
            </nav>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-6 text-center text-xs text-slate-500 lg:px-8">
          <span>Liga de Tiro del Magdalena</span>
          <span className="mx-2">|</span>
          <span>Desarrollado por <span className="font-semibold text-blue-300">Rovanta Technology</span></span>
        </div>
      </footer>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <span className={`text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-blue-300" : "text-blue-700"}`}>{eyebrow}</span>
      <h2 className={`mt-3 text-3xl font-black tracking-tight sm:text-4xl ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <p className={`mt-4 leading-7 ${light ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
    </div>
  );
}
