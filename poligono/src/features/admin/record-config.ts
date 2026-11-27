import type { AppRoute, MockCollection, TableColumn } from "@/types";

export type RecordField = {
  key: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "number";
  required?: boolean;
};

const collectionColumns: Record<MockCollection, TableColumn[]> = {
  users: [
    { key: "name", label: "Nombre" },
    { key: "document", label: "Documento" },
    { key: "email", label: "Correo" },
    { key: "club", label: "Club" },
    { key: "status", label: "Estado" },
  ],
  affiliations: [
    { key: "name", label: "Solicitante" },
    { key: "type", label: "Tipo" },
    { key: "requestedAt", label: "Solicitud" },
    { key: "status", label: "Estado" },
  ],
  cards: [
    { key: "member", label: "Afiliado" },
    { key: "code", label: "Código" },
    { key: "issued", label: "Emisión" },
    { key: "expires", label: "Vence" },
    { key: "status", label: "Estado" },
  ],
  weapons: [
    { key: "owner", label: "Propietario" },
    { key: "type", label: "Tipo" },
    { key: "brand", label: "Marca" },
    { key: "serial", label: "Serial" },
    { key: "status", label: "Estado" },
  ],
  tournaments: [
    { key: "name", label: "Torneo" },
    { key: "modality", label: "Modalidad" },
    { key: "date", label: "Fecha" },
    { key: "participants", label: "Participantes" },
    { key: "status", label: "Estado" },
  ],
  clubs: [
    { key: "name", label: "Club" },
    { key: "manager", label: "Responsable" },
    { key: "city", label: "Ciudad" },
    { key: "members", label: "Miembros" },
    { key: "status", label: "Estado" },
  ],
  reservations: [
    { key: "customer", label: "Cliente" },
    { key: "activity", label: "Actividad" },
    { key: "date", label: "Fecha" },
    { key: "time", label: "Hora" },
    { key: "people", label: "Personas" },
    { key: "status", label: "Estado" },
  ],
};

const collectionFields: Record<MockCollection, RecordField[]> = {
  users: [
    { key: "name", label: "Nombre completo", type: "text", required: true },
    { key: "document", label: "Documento", type: "text", required: true },
    { key: "email", label: "Correo electrónico", type: "email", required: true },
    { key: "phone", label: "Teléfono", type: "tel" },
    { key: "club", label: "Club", type: "text" },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  affiliations: [
    { key: "name", label: "Solicitante", type: "text", required: true },
    { key: "document", label: "Documento", type: "text", required: true },
    { key: "type", label: "Tipo de solicitud", type: "text", required: true },
    { key: "requestedAt", label: "Fecha de solicitud", type: "date", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  cards: [
    { key: "member", label: "Afiliado", type: "text", required: true },
    { key: "code", label: "Código de carnet", type: "text", required: true },
    { key: "issued", label: "Fecha de emisión", type: "date", required: true },
    { key: "expires", label: "Fecha de vencimiento", type: "date", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  weapons: [
    { key: "owner", label: "Propietario", type: "text", required: true },
    { key: "type", label: "Tipo de registro", type: "text", required: true },
    { key: "brand", label: "Marca", type: "text", required: true },
    { key: "serial", label: "Número de serie", type: "text", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  tournaments: [
    { key: "name", label: "Nombre del torneo", type: "text", required: true },
    { key: "modality", label: "Modalidad", type: "text", required: true },
    { key: "date", label: "Fecha", type: "date", required: true },
    { key: "participants", label: "Participantes", type: "number", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  clubs: [
    { key: "name", label: "Nombre del club", type: "text", required: true },
    { key: "manager", label: "Responsable", type: "text", required: true },
    { key: "city", label: "Ciudad", type: "text", required: true },
    { key: "members", label: "Miembros", type: "number", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
  reservations: [
    { key: "customer", label: "Cliente", type: "text", required: true },
    { key: "activity", label: "Actividad", type: "text", required: true },
    { key: "date", label: "Fecha", type: "date", required: true },
    { key: "time", label: "Hora", type: "text", required: true },
    { key: "people", label: "Personas", type: "number", required: true },
    { key: "status", label: "Estado", type: "text", required: true },
  ],
};

export function getCollection(route: AppRoute): MockCollection | null {
  if (route.section === "Usuarios") return "users";
  if (route.section === "Afiliaciones") return "affiliations";
  if (route.section === "Carnets") return "cards";
  if (route.section === "Armas") return "weapons";
  if (route.section === "Torneos") return "tournaments";
  if (route.section === "Clubes") return "clubs";
  return null;
}

export function getColumns(collection: MockCollection) {
  return collectionColumns[collection];
}

export function getFields(collection: MockCollection) {
  return collectionFields[collection];
}

export function getListPath(collection: MockCollection) {
  const paths: Record<MockCollection, string> = {
    users: "/usuarios/gestion",
    affiliations: "/afiliaciones",
    cards: "/usuarios/carnets",
    weapons: "/usuarios/armas",
    tournaments: "/torneos/gestion",
    clubs: "/clubes",
    reservations: "/reservar",
  };
  return paths[collection];
}

export function getCreatePath(collection: MockCollection) {
  const paths: Partial<Record<MockCollection, string>> = {
    users: "/crearUsuario",
    weapons: "/registroArmas",
    tournaments: "/torneos/crear",
    clubs: "/crearClub",
  };
  return paths[collection];
}

export function isRecordForm(route: AppRoute) {
  return /crear|nuevo|nueva|registro/i.test(route.path);
}

export function isRecordDetail(route: AppRoute) {
  return /detalle|verClub|carnetUsuario|armaUsuario/i.test(route.path);
}
