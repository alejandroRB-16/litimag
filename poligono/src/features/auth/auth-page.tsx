"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { LoadingState } from "@/components/ui/loading-state";

type AuthKind = "login" | "register" | "recover";

export function AuthPage({ kind }: { kind: AuthKind }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [values, setValues] = useState({
    primerNombre: "",
    segundoNombre: "",
    primerApellido: "",
    segundoApellido: "",
    confirmarContrasena: "",
  });

  const title = kind === "login" ? "Bienvenido de nuevo" : kind === "register" ? "Crea tu cuenta" : "Recupera tu contraseña";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (kind === "register" && password !== values.confirmarContrasena) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    if (kind === "recover") {
      window.setTimeout(() => {
        setMessage("Demostración: no se envió ningún correo; el flujo de recuperación queda listo para conectar.");
        setLoading(false);
      }, 250);
      return;
    }

    if (kind === "register") {
      window.setTimeout(() => {
        setMessage("Demostración completada: no se creó una cuenta ni se guardaron tus datos.");
        setLoading(false);
      }, 250);
      return;
    }

    setMessage("Acceso de demostración: no se validaron credenciales ni se creó una sesión.");
    window.setTimeout(() => {
      setLoading(false);
      router.push("/dashboard/");
    }, 250);
  }

  const inputClass = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-lg">
        <Link href="/" prefetch={false} className="mx-auto mb-6 flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9">
          <div className="mb-7 flex flex-col items-center text-center">
            <img src="/images/LogoPoligono.webp" alt="Logo de LITIMAG" className="h-20 w-20 rounded-full object-cover" />
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700"><ShieldCheck size={14} /> Liga de Tiro del Magdalena</span>
            <h1 className="mt-2 text-2xl font-black text-slate-900">{title}</h1>
            <p className="mt-2 text-sm text-slate-500">
              {kind === "login" ? "Ingresa los datos asociados a tu cuenta." : kind === "register" ? "Completa tus datos para unirte a la comunidad." : "Simula la solicitud de recuperación de tu cuenta."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {kind === "register" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">Primer nombre<input className={inputClass} required value={values.primerNombre} onChange={(e) => setValues({ ...values, primerNombre: e.target.value })} /></label>
                <label className="text-sm font-semibold text-slate-700">Segundo nombre <span className="font-normal text-slate-400">(opcional)</span><input className={inputClass} value={values.segundoNombre} onChange={(e) => setValues({ ...values, segundoNombre: e.target.value })} /></label>
                <label className="text-sm font-semibold text-slate-700">Primer apellido<input className={inputClass} required value={values.primerApellido} onChange={(e) => setValues({ ...values, primerApellido: e.target.value })} /></label>
                <label className="text-sm font-semibold text-slate-700">Segundo apellido <span className="font-normal text-slate-400">(opcional)</span><input className={inputClass} value={values.segundoApellido} onChange={(e) => setValues({ ...values, segundoApellido: e.target.value })} /></label>
              </div>
            )}
            <label className="block text-sm font-semibold text-slate-700">Correo electrónico<input className={inputClass} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nombre@correo.com" /></label>
            {kind !== "recover" && (
              <>
                <label className="block text-sm font-semibold text-slate-700">Contraseña
                  <span className="relative mt-1.5 block">
                    <input className={`${inputClass} pr-12`} type={showPassword ? "text" : "password"} autoComplete={kind === "login" ? "current-password" : "new-password"} minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                  </span>
                </label>
                {kind === "register" && <label className="block text-sm font-semibold text-slate-700">Confirmar contraseña<input className={inputClass} type="password" autoComplete="new-password" minLength={6} required value={values.confirmarContrasena} onChange={(e) => setValues({ ...values, confirmarContrasena: e.target.value })} /></label>}
              </>
            )}
            {kind === "login" && <div className="text-right"><Link href="/recoverPassword" prefetch={false} className="text-sm font-semibold text-blue-700 hover:underline">¿Olvidaste tu contraseña?</Link></div>}
            {message && <p role={message.startsWith("Las contraseñas") ? "alert" : "status"} className={`rounded-lg px-4 py-3 text-sm ${message.startsWith("Las contraseñas") ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"}`}>{message}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60">
              {loading ? "Procesando…" : kind === "login" ? "Iniciar sesión" : kind === "register" ? "Crear cuenta" : "Enviar enlace"}
            </button>
            {loading && <LoadingState label="Procesando en modo demostración…" />}
          </form>
          <p className="mt-4 text-center text-xs text-slate-400">Interfaz de demostración. No se envían ni guardan credenciales.</p>
          <p className="mt-6 text-center text-sm text-slate-500">
            {kind === "login" ? <>¿No tienes cuenta? <Link href="/register" prefetch={false} className="font-bold text-blue-700 hover:underline">Regístrate</Link></> : kind === "register" ? <>¿Ya tienes una cuenta? <Link href="/login" prefetch={false} className="font-bold text-blue-700 hover:underline">Inicia sesión</Link></> : <>¿Recordaste tu contraseña? <Link href="/login" prefetch={false} className="font-bold text-blue-700 hover:underline">Volver a iniciar sesión</Link></>}
          </p>
        </section>
      </div>
    </main>
  );
}
