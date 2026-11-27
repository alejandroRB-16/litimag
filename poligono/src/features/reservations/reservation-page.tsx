"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, Map, ShieldCheck, Users } from "lucide-react";
import { LoadingState } from "@/components/ui/loading-state";
import { useMockData } from "@/features/data/mock-data-provider";

type Reservation = {
  activity: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  grupoSize: string;
  fecha: string;
  hora: string;
  mensaje: string;
  verification: string;
};

const initialForm: Reservation = {
  activity: "",
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  grupoSize: "",
  fecha: "",
  hora: "",
  mensaje: "",
  verification: "",
};

const activities = [
  ["paintball", "Paintball", "Juego táctico con marcadores de pintura"],
  ["hobbie", "Tiro · Recreativo", "Capacitación orientada a recreación"],
  ["deporte", "Tiro · Deportivo", "Entrenamiento deportivo"],
  ["defensa", "Tiro · Defensa", "Capacitación defensiva"],
  ["tramite", "Cursos y certificaciones", "Formación y trámites"],
];

const features = [
  { icon: ShieldCheck, title: "Seguridad", text: "Protocolos y equipo de protección" },
  { icon: Users, title: "Para grupos", text: "Planes para amigos y equipos" },
  { icon: Map, title: "Varios escenarios", text: "Una experiencia para cada plan" },
];

export function ReservationPage() {
  const { createRecord } = useMockData();
  const [form, setForm] = useState<Reservation>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof Reservation>(key: K, value: Reservation[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
    setSubmitted(false);
  }

  function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.activity) nextErrors.activity = "Selecciona el tipo de actividad.";
    if (!form.nombre.trim()) nextErrors.nombre = "El nombre es obligatorio.";
    if (!form.apellido.trim()) nextErrors.apellido = "El apellido es obligatorio.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Ingresa un correo válido.";
    if (form.telefono && !/^3\d{9}$/.test(form.telefono.replace(/\s/g, ""))) nextErrors.telefono = "Ingresa 10 dígitos, comenzando por 3.";
    if (!form.grupoSize) nextErrors.grupoSize = "Selecciona el tamaño del grupo.";
    if (!form.fecha) nextErrors.fecha = "Selecciona una fecha.";
    else if (form.fecha < new Date().toISOString().slice(0, 10)) nextErrors.fecha = "La fecha debe ser igual o posterior a hoy.";
    if (!form.hora) nextErrors.hora = "Selecciona una hora.";
    if (form.verification !== "10") nextErrors.verification = "La respuesta correcta es 10.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    window.setTimeout(() => {
      createRecord("reservations", {
        customer: `${form.nombre} ${form.apellido}`.trim(),
        activity: activities.find(([value]) => value === form.activity)?.[1] ?? form.activity,
        date: form.fecha,
        time: form.hora,
        people: form.grupoSize === "20+" ? 20 : Number(form.grupoSize.split("-")[0]),
        status: "Pendiente",
        email: form.email,
        phone: form.telefono || "No proporcionado",
        notes: form.mensaje || "Sin observaciones",
      });
      setSaving(false);
      setSubmitted(true);
    }, 250);
  }

  const fieldClass = "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
  const labelClass = "block text-sm font-semibold text-slate-700";

  return (
    <main className="min-h-screen bg-slate-50 pb-14 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" prefetch={false} className="flex items-center gap-3 font-bold">
            <img src="/images/LogoPoligono.webp" alt="" className="h-10 w-10 rounded-full object-cover" />
            <span>LITIMAG · Liga de Tiro del Magdalena</span>
          </Link>
          <Link href="/" prefetch={false} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"><ArrowLeft size={16} /> Volver al inicio</Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5">
        <section className="relative mt-8 overflow-hidden rounded-2xl bg-slate-900 px-6 py-10 text-center text-white sm:py-14">
          <img src="/images/Paintball.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-slate-950/55" />
          <div className="relative">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/15"><CalendarDays /></span>
            <h1 className="mt-4 text-3xl font-black sm:text-4xl">Reserva tu experiencia</h1>
            <p className="mt-3 text-slate-200">Reserva una actividad con la Liga de Tiro del Magdalena en Santa Marta.</p>
          </div>
        </section>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm"><Icon className="mx-auto text-blue-600" size={22} /><h2 className="mt-2 font-bold">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{text}</p></div>)}
        </div>

        <form onSubmit={submitReservation} noValidate className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-blue-600 px-6 py-5 text-white">
            <h2 className="text-xl font-bold">Completa tu reserva</h2>
            <p className="mt-1 text-sm text-blue-100">Completa tus datos para registrar una solicitud en esta demostración.</p>
          </div>
          {submitted && <div role="status" className="mx-5 mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 sm:mx-8"><CheckCircle2 className="mt-0.5 shrink-0" size={18} /><span><strong>Solicitud registrada en esta demostración.</strong> La información se mantiene en memoria y se perderá al recargar la página.</span></div>}
          <div className="space-y-7 p-5 sm:p-8">
            <fieldset>
              <legend className="text-sm font-bold">Tipo de actividad <span className="text-red-600">*</span></legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {activities.map(([value, name, description]) => (
                  <label key={value} className={`cursor-pointer rounded-xl border p-4 transition ${form.activity === value ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100" : "border-slate-200 hover:border-blue-300"}`}>
                    <input type="radio" name="activity" value={value} checked={form.activity === value} onChange={(event) => update("activity", event.target.value)} className="sr-only" />
                    <span className="flex items-center justify-between font-semibold">{name}{form.activity === value && <CheckCircle2 size={18} className="text-blue-600" />}</span>
                    <span className="mt-1 block text-xs text-slate-500">{description}</span>
                  </label>
                ))}
              </div>
              {errors.activity && <p className="mt-2 text-sm text-red-600">{errors.activity}</p>}
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>Nombre *
                <input className={fieldClass} value={form.nombre} onChange={(event) => update("nombre", event.target.value)} autoComplete="given-name" />
                {errors.nombre && <FieldError>{errors.nombre}</FieldError>}
              </label>
              <label className={labelClass}>Apellido *
                <input className={fieldClass} value={form.apellido} onChange={(event) => update("apellido", event.target.value)} autoComplete="family-name" />
                {errors.apellido && <FieldError>{errors.apellido}</FieldError>}
              </label>
              <label className={labelClass}>Correo electrónico *
                <input type="email" className={fieldClass} value={form.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </label>
              <label className={labelClass}>Teléfono <span className="font-normal text-slate-400">(opcional)</span>
                <input type="tel" className={fieldClass} placeholder="300 123 4567" value={form.telefono} onChange={(event) => update("telefono", event.target.value)} autoComplete="tel" />
                {errors.telefono && <FieldError>{errors.telefono}</FieldError>}
              </label>
              <label className={labelClass}>Tamaño del grupo *
                <select className={fieldClass} value={form.grupoSize} onChange={(event) => update("grupoSize", event.target.value)}>
                  <option value="">Selecciona…</option><option value="1-5">1–5 personas</option><option value="6-10">6–10 personas</option><option value="11-19">11–19 personas</option><option value="20+">20 o más personas</option>
                </select>
                {errors.grupoSize && <FieldError>{errors.grupoSize}</FieldError>}
              </label>
              <label className={labelClass}>Fecha preferida *
                <input type="date" className={fieldClass} value={form.fecha} onChange={(event) => update("fecha", event.target.value)} />
                {errors.fecha && <FieldError>{errors.fecha}</FieldError>}
              </label>
              <label className={labelClass}>Hora preferida *
                <select className={fieldClass} value={form.hora} onChange={(event) => update("hora", event.target.value)}>
                  <option value="">Selecciona…</option>{["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"].map((time) => <option key={time} value={time}>{time}</option>)}
                </select>
                {errors.hora && <FieldError>{errors.hora}</FieldError>}
              </label>
              <div className="flex items-end gap-3 rounded-lg bg-blue-50 p-4 text-sm text-blue-900 sm:col-span-2"><Clock3 size={19} className="shrink-0" /><span>La selección de horario forma parte de una demostración visual y no confirma disponibilidad real.</span></div>
            </div>

            <label className={labelClass}>Mensaje adicional <span className="font-normal text-slate-400">(opcional)</span>
              <textarea rows={4} className={fieldClass} placeholder="Cuéntanos sobre tu evento o cualquier requerimiento." value={form.mensaje} onChange={(event) => update("mensaje", event.target.value)} />
            </label>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <label className={labelClass}>Verificación de seguridad: ¿cuánto es 3 + 7? *
                <input type="number" inputMode="numeric" className={`${fieldClass} max-w-40`} value={form.verification} onChange={(event) => update("verification", event.target.value)} />
                {errors.verification && <FieldError>{errors.verification}</FieldError>}
              </label>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link href="/" prefetch={false} className="rounded-lg border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancelar</Link>
              <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60">{saving ? "Registrando…" : "Registrar solicitud de reserva"}</button>
            </div>
            {saving && <LoadingState label="Registrando solicitud en memoria…" />}
            <p className="text-xs leading-5 text-slate-500">Demostración visual: la solicitud no se envía a un servicio externo.</p>
          </div>
        </form>
      </div>
    </main>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <span className="mt-1 block text-xs font-medium text-red-600">{children}</span>;
}
