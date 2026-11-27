"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import {
  Check,
  ChevronRight,
  ClipboardList,
  FileBadge,
  Filter,
  LoaderCircle,
  Pencil,
  Plus,
  Search,
  Shield,
  Trash2,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AdminLayout } from "@/components/layouts/admin-layout";
import { MemberLayout } from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingState } from "@/components/ui/loading-state";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { StatusBadge } from "@/components/ui/status-badge";
import { Toast } from "@/components/ui/toast";
import { useMockData } from "@/features/data/mock-data-provider";
import { getCollection, getColumns, getCreatePath, getFields, getListPath, isRecordDetail, isRecordForm, type RecordField } from "@/features/admin/record-config";
import type { AppRoute, MockCollection, MockRecord } from "@/types";

const pageSize = 5;

export function PortalPage({ route }: { route: AppRoute }) {
  const content = route.area === "member"
    ? <MemberWorkspace key={route.path} route={route} />
    : <AdminWorkspace key={route.path} route={route} />;
  const Layout = route.area === "member" ? MemberLayout : AdminLayout;

  return (
    <Layout currentPath={route.path}>
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-blue-700">{route.section}</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950">{route.title}</h1>
          <p className="mt-2 text-sm text-slate-500">{route.description}</p>
        </div>
        {route.path !== "/dashboard" && route.path !== "/dashboardAdmin" && (
          <Link href={route.area === "member" ? "/dashboard" : "/dashboardAdmin"} prefetch={false} className="text-sm font-semibold text-blue-700 hover:underline">
            Volver al inicio
          </Link>
        )}
      </header>
      {content}
    </Layout>
  );
}

function AdminWorkspace({ route }: { route: AppRoute }) {
  const { database } = useMockData();
  const collection = getCollection(route);

  if (route.path === "/dashboardAdmin") return <AdminOverview />;
  if (!collection) return <EmptyState title="Sección no disponible" description="No hay contenido configurado para esta página." />;

  if (route.path === "/estadisticaCarnet") {
    return <CollectionStats collection="cards" title="Estado de carnets" />;
  }
  if (route.path === "/torneos/ranking") return <TournamentRanking records={database.tournaments} />;
  if (isRecordDetail(route)) {
    return <RecordDetail route={route} collection={collection} />;
  }
  if (isRecordForm(route) || /editar/i.test(route.path)) {
    return <RecordFormPage key={route.path} route={route} collection={collection} />;
  }

  return <RecordList route={route} collection={collection} />;
}

function AdminOverview() {
  const { database } = useMockData();
  const cards: { title: string; value: number; href: string; icon: LucideIcon; tint: string }[] = [
    { title: "Usuarios activos", value: database.users.filter((record) => record.status === "Activo").length, href: "/usuarios/gestion", icon: Users, tint: "blue" },
    { title: "Afiliaciones por revisar", value: database.affiliations.filter((record) => record.status === "Pendiente" || record.status === "En revisión").length, href: "/afiliaciones", icon: Shield, tint: "amber" },
    { title: "Torneos programados", value: database.tournaments.filter((record) => record.status !== "Finalizado").length, href: "/torneos/gestion", icon: Trophy, tint: "violet" },
    { title: "Clubes vinculados", value: database.clubs.length, href: "/clubes", icon: Users, tint: "emerald" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ title, value, href, icon: Icon, tint }) => (
          <Link key={title} href={href} prefetch={false} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">{title}</span>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tint === "amber" ? "bg-amber-50 text-amber-700" : tint === "violet" ? "bg-violet-50 text-violet-700" : tint === "emerald" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}><Icon size={19} /></span>
            </div>
            <p className="mt-4 text-3xl font-black text-slate-950">{value}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">Abrir sección <ChevronRight size={14} /></span>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div><h2 className="font-bold">Actividad reciente</h2><p className="mt-1 text-xs text-slate-500">Resumen de datos simulados</p></div>
            <ClipboardList size={19} className="text-slate-400" />
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { label: "Solicitudes de afiliación", value: `${database.affiliations.length} registros`, href: "/afiliaciones" },
              { label: "Usuarios registrados", value: `${database.users.length} cuentas`, href: "/usuarios/gestion" },
              { label: "Clubes vinculados", value: `${database.clubs.length} clubes`, href: "/clubes" },
            ].map((item) => <Link key={item.label} href={item.href} prefetch={false} className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50"><span className="text-sm font-semibold">{item.label}</span><span className="text-sm text-slate-500">{item.value}</span></Link>)}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-bold">Accesos rápidos</h2>
          <div className="mt-4 grid gap-2">
            {[
              ["/crearUsuario", "Crear usuario"],
              ["/torneos/crear", "Crear torneo"],
              ["/crearClub", "Registrar club"],
            ].map(([href, label]) => <Link key={href} href={href} prefetch={false} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-3 text-sm font-semibold hover:border-blue-300 hover:bg-blue-50"><span className="flex items-center gap-2"><Plus size={16} className="text-blue-600" />{label}</span><ChevronRight size={15} className="text-slate-400" /></Link>)}
          </div>
          <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-900">Los cambios se simulan en memoria durante esta sesión y se reinician al recargar la página.</p>
        </Card>
      </div>
    </div>
  );
}

function RecordList({
  route,
  collection,
  statusOnly,
}: {
  route: AppRoute;
  collection: MockCollection;
  statusOnly?: string;
}) {
  const { database, createRecord, updateRecord, deleteRecord } = useMockData();
  const sourceRecords = database[collection];
  const fields = getFields(collection);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState(statusOnly ?? "Todos");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MockRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MockRecord | null>(null);
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const statuses = useMemo(
    () => [...new Set(sourceRecords.map((record) => String(record.status ?? "")))].filter(Boolean),
    [sourceRecords],
  );
  const filtered = useMemo(() => sourceRecords.filter((record) => {
    const matchesText = Object.values(record).some((value) => String(value).toLowerCase().includes(query.toLowerCase().trim()));
    const matchesStatus = statusFilter === "Todos" || record.status === statusFilter;
    return matchesText && matchesStatus;
  }), [sourceRecords, query, statusFilter]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleRecords = filtered.slice((page - 1) * pageSize, page * pageSize);
  const columns = getColumns(collection);

  function saveRecord(values: Omit<MockRecord, "id">) {
    if (saving) return;
    setSaving(true);
    window.setTimeout(() => {
      if (editingRecord) {
        updateRecord(collection, editingRecord.id, values);
        setToast("Registro actualizado correctamente.");
      } else {
        createRecord(collection, values);
        setToast("Registro creado correctamente.");
        setPage(1);
      }
      setSaving(false);
      setFormOpen(false);
      setEditingRecord(null);
    }, 250);
  }

  function confirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    window.setTimeout(() => {
      deleteRecord(collection, deleteTarget.id);
      setDeleting(false);
      setDeleteTarget(null);
      setToast("Registro eliminado de la demostración.");
      setPage(1);
    }, 250);
  }

  const createPath = getCreatePath(collection);

  return (
    <div className="space-y-4">
      <Toast message={toast} />
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-bold">{route.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{filtered.length} de {sourceRecords.length} registros</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative min-w-0 sm:w-64">
              <span className="sr-only">Buscar registros</span>
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Buscar registros" className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
            </label>
            {statusOnly ? (
              <span className="inline-flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-800"><Filter size={15} />{statusOnly}</span>
            ) : (
              <label className="relative">
                <span className="sr-only">Filtrar por estado</span>
                <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-40">
                  <option value="Todos">Todos los estados</option>
                  {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </label>
            )}
            <Button onClick={() => { setEditingRecord(null); setFormOpen(true); }}>
              <Plus size={16} />{createPath ? "Nuevo registro" : "Agregar registro"}
            </Button>
          </div>
        </div>
        {visibleRecords.length ? (
          <DataTable
            columns={columns}
            records={visibleRecords}
            actions={(record) => (
              <div className="flex justify-end gap-1">
                <button type="button" onClick={() => { setEditingRecord(record); setFormOpen(true); }} className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700" aria-label={`Editar ${String(record.name ?? record.member ?? record.customer ?? "registro")}`}><Pencil size={16} /></button>
                <button type="button" onClick={() => setDeleteTarget(record)} className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700" aria-label="Eliminar registro"><Trash2 size={16} /></button>
              </div>
            )}
          />
        ) : <EmptyState title="No se encontraron registros" description="Ajusta el texto de búsqueda o el filtro de estado, o crea un registro nuevo." />}
        <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">Datos de demostración en memoria; no se envían a ningún servicio.</p>
      </Card>

      <Modal open={formOpen} onClose={() => { if (!saving) setFormOpen(false); }} title={editingRecord ? "Editar registro" : "Crear registro"}>
        <RecordEditor
          key={editingRecord?.id ?? "new"}
          fields={fields}
          initialRecord={editingRecord}
          saving={saving}
          onCancel={() => setFormOpen(false)}
          onSave={saveRecord}
        />
      </Modal>
      <Modal open={Boolean(deleteTarget)} onClose={() => { if (!deleting) setDeleteTarget(null); }} title="Confirmar eliminación">
        <p className="text-sm leading-6 text-slate-600">¿Quieres retirar este registro de la demostración? Esta acción no se puede deshacer dentro de esta sesión.</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" disabled={deleting} onClick={() => setDeleteTarget(null)}>Cancelar</Button>
          <Button variant="danger" disabled={deleting} onClick={confirmDelete}>{deleting ? <LoaderCircle size={16} className="animate-spin" /> : <Trash2 size={16} />}{deleting ? "Eliminando…" : "Eliminar"}</Button>
          {deleting && <LoadingState label="Eliminando registro de la demostración…" />}
        </div>
      </Modal>
    </div>
  );
}

function RecordEditor({
  fields,
  initialRecord,
  saving,
  onSave,
  onCancel,
}: {
  fields: RecordField[];
  initialRecord: MockRecord | null;
  saving: boolean;
  onSave: (values: Omit<MockRecord, "id">) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.key, String(initialRecord?.[field.key] ?? defaultFor(field.key))])),
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(fields.map((field) => [
      field.key,
      field.type === "number" ? Number(values[field.key]) : values[field.key].trim(),
    ]));
    onSave(payload);
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <label key={field.key} className={`text-sm font-semibold text-slate-700 ${field.key === "description" ? "sm:col-span-2" : ""}`}>
          {field.label}{field.required && <span className="ml-1 text-rose-600">*</span>}
          {field.key === "status" ? (
            <select required={field.required} value={values[field.key]} onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
              {["Activo", "Pendiente", "En revisión", "Aprobada", "Vigente", "Vencido", "Disponible", "Stock bajo", "Confirmada", "Pagada", "Finalizado", "Inscripciones abiertas"].map((status) => <option key={status}>{status}</option>)}
            </select>
          ) : (
            <input
              type={field.type}
              required={field.required}
              min={field.type === "number" ? 0 : undefined}
              value={values[field.key] ?? ""}
              onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          )}
        </label>
      ))}
      <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
        <Button type="button" variant="secondary" disabled={saving} onClick={onCancel}>Cancelar</Button>
        <Button type="submit" disabled={saving}>{saving ? <LoaderCircle size={16} className="animate-spin" /> : <Check size={16} />}{saving ? "Guardando…" : "Guardar"}</Button>
        {saving && <LoadingState label="Guardando cambios en memoria…" />}
      </div>
    </form>
  );
}

function RecordFormPage({ route, collection }: { route: AppRoute; collection: MockCollection }) {
  const router = useRouter();
  const { database, createRecord, updateRecord } = useMockData();
  const editing = /editar/i.test(route.path);
  const currentRecord = editing ? database[collection][0] ?? null : null;
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  function save(values: Omit<MockRecord, "id">) {
    if (saving) return;
    setSaving(true);
    window.setTimeout(() => {
      if (editing && currentRecord) updateRecord(collection, currentRecord.id, values);
      else createRecord(collection, values);
      setSaving(false);
      setSaved(true);
    }, 250);
  }

  return (
    <Card className="max-w-3xl p-5 sm:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><Plus size={20} /></span>
        <div><h2 className="font-bold">{route.title}</h2><p className="mt-1 text-sm text-slate-500">{editing ? "Actualiza los datos del registro de demostración." : "Completa los campos para agregar un registro de demostración."}</p></div>
      </div>
      {saved ? (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
          <p className="font-semibold">{editing ? "Los cambios se aplicaron en memoria." : "El registro se agregó en memoria."}</p>
          <Link href={`${getListPath(collection)}/`} prefetch={false} className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-700">Volver al listado <ChevronRight size={15} /></Link>
        </div>
      ) : (
        <>
          {editing && !currentRecord && <div className="mb-5 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">No hay registros iniciales; al guardar se creará uno nuevo.</div>}
          <RecordEditor
            key={`${route.path}-${currentRecord?.id ?? "new"}`}
            fields={getFields(collection)}
            initialRecord={currentRecord}
            saving={saving}
            onCancel={() => router.push(`${getListPath(collection)}/`)}
            onSave={save}
          />
        </>
      )}
      <p className="mt-5 text-xs text-slate-400">Los datos son temporales y se reinician al recargar la página.</p>
    </Card>
  );
}

function RecordDetail({ route, collection }: { route: AppRoute; collection: MockCollection }) {
  const { database, updateRecord } = useMockData();
  const [notice, setNotice] = useState("");
  const record = database[collection][0];
  if (!record) return <EmptyState title="Aún no hay registros" description="Agrega un registro para ver aquí el detalle simulado." />;

  return (
    <Card className="max-w-3xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{route.section}</p><h2 className="mt-1 text-lg font-bold">{String(record.name ?? record.member ?? record.owner ?? record.customer ?? route.title)}</h2></div>
        {record.status && <StatusBadge status={String(record.status)} />}
      </div>
      <dl className="grid gap-0 sm:grid-cols-2">
        {Object.entries(record).filter(([key]) => key !== "id").map(([key, value]) => (
          <div key={key} className="border-b border-slate-100 px-5 py-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{humanize(key)}</dt>
            <dd className="mt-1 font-medium text-slate-800">{String(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2 p-5">
        <Link href={`${getListPath(collection)}/`} prefetch={false} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Volver al listado</Link>
        {route.section === "Afiliaciones" && <Button onClick={() => { updateRecord(collection, record.id, { status: "Aprobada" }); setNotice("Solicitud aprobada en la demostración."); }}>Aprobar solicitud</Button>}
      </div>
      {notice && <div className="px-5 pb-5"><Toast message={notice} /></div>}
    </Card>
  );
}

function CollectionStats({ collection, title }: { collection: MockCollection; title: string }) {
  const { database } = useMockData();
  const records = database[collection];
  const active = records.filter((record) => !String(record.status).toLowerCase().includes("vencido")).length;
  const expired = records.length - active;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      <MetricCard title="Carnets registrados" value={records.length} icon={FileBadge} />
      <MetricCard title="Vigentes" value={active} icon={Check} />
      <MetricCard title="Vencidos" value={expired} icon={ClipboardList} />
      <Card className="p-5 md:col-span-3"><h2 className="font-bold">{title}</h2><p className="mt-2 text-sm text-slate-500">Indicadores calculados a partir de los datos simulados en memoria.</p><div className="mt-5"><DataTable columns={getColumns(collection)} records={records} /></div></Card>
    </div>
  );
}

function MemberWorkspace({ route }: { route: AppRoute }) {
  const { database, updateRecord } = useMockData();
  const [notice, setNotice] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [verificationResult, setVerificationResult] = useState<MockRecord | null>(null);

  if (route.path === "/dashboard") {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <InfoCard icon={FileBadge} title="Mi carnet digital" text="Consulta el estado y la vigencia de tu afiliación." href="/carnet" action="Ver carnet" />
        <InfoCard icon={Shield} title="Estado de afiliación" text="Revisa tus datos de miembro y club asociado." href="/profile" action="Ver perfil" />
        <InfoCard icon={Trophy} title="Torneos disponibles" text="Explora competencias y consulta resultados." href="/torneos" action="Ver torneos" />
        <Card className="p-6 md:col-span-2 xl:col-span-3"><h2 className="font-bold">Próxima actividad</h2><p className="mt-2 text-sm text-slate-500">{String(database.tournaments.find((item) => item.status !== "Finalizado")?.name ?? "No hay actividades programadas")} · información de demostración</p><Link href="/mis-torneos" prefetch={false} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">Ver mis torneos <ChevronRight size={15} /></Link></Card>
      </div>
    );
  }

  if (route.path === "/torneos" || route.path === "/mis-torneos") {
    const tournaments = route.path === "/mis-torneos" ? database.tournaments.filter((item) => item.status === "Finalizado") : database.tournaments;
    return (
      <div className="space-y-4">
        {tournaments.map((tournament) => (
          <Card key={tournament.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{String(tournament.modality)}</p><h2 className="mt-1 text-lg font-bold">{String(tournament.name)}</h2><p className="mt-1 text-sm text-slate-500">{String(tournament.date)} · {String(tournament.participants)} participantes</p></div>
              <div className="flex items-center gap-3"><StatusBadge status={String(tournament.status)} />{route.path === "/torneos" && <Button size="sm" onClick={() => { updateRecord("tournaments", tournament.id, { participants: Number(tournament.participants) + 1 }); setNotice(`Inscripción de demostración registrada para ${String(tournament.name)}.`); }}>Inscribirme</Button>}</div>
          </Card>
        ))}
        {notice && <Toast message={notice} />}
        <Link href="/ranking" prefetch={false} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">Consultar ranking <ChevronRight size={15} /></Link>
      </div>
    );
  }

  if (route.path === "/ranking") return <TournamentRanking records={database.tournaments} />;

  if (route.path === "/profile") {
    const user = database.users[0];
    return user ? (
      <Card className="max-w-3xl p-5 sm:p-8">
        <h2 className="text-lg font-bold">Información de cuenta</h2>
        <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); updateRecord("users", user.id, { name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")) }); setNotice("Perfil actualizado en esta sesión de demostración."); }}>
          {([
            ["name", "Nombre completo", user.name],
            ["document", "Documento", user.document],
            ["email", "Correo electrónico", user.email],
            ["phone", "Teléfono", user.phone],
          ] as [string, string, string | number][]).map(([name, label, value]) => <label key={name} className="text-sm font-semibold text-slate-700">{label}<input name={name} defaultValue={String(value)} readOnly={name === "document"} className={`mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500 ${name === "document" ? "bg-slate-50 text-slate-500" : ""}`} required={name !== "phone"} /></label>)}
          <div className="sm:col-span-2"><Button type="submit">Guardar cambios</Button></div>
        </form>
        {notice && <div className="mt-4"><Toast message={notice} /></div>}
      </Card>
    ) : <EmptyState title="Perfil no disponible" description="No hay datos de miembro cargados en la demostración." />;
  }

  if (route.path === "/carnet") {
    const card = database.cards[0];
    return card ? (
      <div className="max-w-xl space-y-4">
        <Card className="overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
          <div className="flex items-start justify-between p-6"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Afiliación deportiva</p><h2 className="mt-2 text-2xl font-black">Liga de Tiro del Magdalena</h2></div><img src="/images/LogoPoligono.webp" alt="" className="h-12 w-12 rounded-full object-cover" /></div>
          <div className="px-6 pb-6"><p className="text-sm text-slate-300">Afiliado</p><p className="mt-1 text-xl font-bold">{String(card.member)}</p><div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4"><div><p className="text-xs text-slate-400">Código</p><p className="mt-1 font-semibold">{String(card.code)}</p></div><div><p className="text-xs text-slate-400">Vigencia</p><p className="mt-1 font-semibold">{String(card.expires)}</p></div></div></div>
        </Card>
        <div className="flex flex-wrap gap-2"><Button onClick={() => window.print()}>Imprimir carnet</Button><Link href="/carnet-verificacion" prefetch={false} className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white">Verificar carnet</Link></div>
        <p className="text-xs text-slate-500">Carnet visual de demostración, sin validez oficial.</p>
      </div>
    ) : <EmptyState title="Carnet no disponible" description="No se encontraron carnets en los datos simulados." />;
  }

  if (route.path === "/carnet-verificacion") {
    const result = database.cards.find((card) => card.code === verificationCode.trim());
    return (
      <Card className="max-w-xl p-5 sm:p-7">
        <h2 className="text-lg font-bold">Verificación de carnet</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Ingresa uno de los códigos de muestra, por ejemplo LIT-2025-001.</p>
        <form className="mt-5 flex flex-col gap-3 sm:flex-row" onSubmit={(event) => { event.preventDefault(); setVerificationResult(result ?? null); setNotice(result ? "Carnet encontrado en datos de demostración." : "No se encontró un carnet con ese código."); }}>
          <input value={verificationCode} onChange={(event) => setVerificationCode(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="LIT-2025-001" aria-label="Código del carnet" required />
          <Button type="submit">Verificar</Button>
        </form>
        {notice && <div className="mt-4"><Toast message={notice} tone={verificationResult ? "success" : "error"} /></div>}
        {verificationResult && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4"><p className="font-bold text-emerald-900">{String(verificationResult.member)}</p><p className="mt-1 text-sm text-emerald-800">Estado: {String(verificationResult.status)} · Vigencia: {String(verificationResult.expires)}</p></div>}
      </Card>
    );
  }

  return <EmptyState title="Sección no disponible" description="No hay contenido configurado para esta página." />;
}

function TournamentRanking({ records }: { records: MockRecord[] }) {
  const ranking = [
    { position: 1, name: "Camila Ríos", category: "Pistola 10 m", score: 542 },
    { position: 2, name: "Mateo Herrera", category: "Rifle 10 m", score: 535 },
    { position: 3, name: "Valentina Acosta", category: "Pistola 10 m", score: 534 },
    { position: 4, name: "Samuel Pardo", category: "Pistola 10 m", score: 521 },
  ];
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-slate-200 p-5"><h2 className="font-bold">Mejores puntajes publicados</h2><p className="mt-1 text-sm text-slate-500">{records.length} competencias en los datos de demostración</p></div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Posición</th><th className="px-5 py-3">Competidor</th><th className="px-5 py-3">Modalidad</th><th className="px-5 py-3 text-right">Puntaje</th></tr></thead>
          <tbody>{ranking.map((row) => <tr key={row.position} className="border-t border-slate-100"><td className="px-5 py-4 font-bold">{row.position}</td><td className="px-5 py-4 font-semibold">{row.name}</td><td className="px-5 py-4 text-slate-600">{row.category}</td><td className="px-5 py-4 text-right font-black text-blue-700">{row.score}</td></tr>)}</tbody>
        </table>
      </div>
    </Card>
  );
}

function InfoCard({ icon: Icon, title, text, href, action }: { icon: LucideIcon; title: string; text: string; href: string; action: string }) {
  return (
    <Card className="p-6">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22} /></span>
      <h2 className="mt-5 text-lg font-bold">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{text}</p>
      <Link href={href} prefetch={false} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700">{action}<ChevronRight size={16} /></Link>
    </Card>
  );
}

function MetricCard({ title, value, icon: Icon }: { title: string; value: string | number; icon: LucideIcon }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">{title}</span><Icon size={19} className="text-blue-600" /></div>
      <p className="mt-3 text-2xl font-black text-slate-950">{value}</p>
    </Card>
  );
}

function defaultFor(key: string) {
  if (key === "status") return "Activo";
  if (key === "requestedAt" || key === "issued" || key === "expires" || key === "date") return "";
  if (key === "participants" || key === "members" || key === "people" || key === "stock" || key === "price" || key === "total") return "0";
  return "";
}

function humanize(value: string) {
  const labels: Record<string, string> = {
    name: "Nombre",
    document: "Documento",
    email: "Correo",
    phone: "Teléfono",
    club: "Club",
    status: "Estado",
    requestedAt: "Fecha de solicitud",
    type: "Tipo",
    member: "Afiliado",
    code: "Código",
    issued: "Fecha de emisión",
    expires: "Vencimiento",
    owner: "Propietario",
    brand: "Marca",
    serial: "Serial",
    modality: "Modalidad",
    date: "Fecha",
    participants: "Participantes",
    manager: "Responsable",
    city: "Ciudad",
    members: "Miembros",
    customer: "Cliente",
    activity: "Actividad",
    time: "Hora",
    people: "Personas",
    product: "Producto",
    total: "Total",
    description: "Descripción",
    category: "Categoría",
    stock: "Existencias",
    price: "Precio",
    contact: "Contacto",
  };
  return labels[value] ?? value;
}

