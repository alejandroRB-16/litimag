import type { MockDatabase } from "@/types";

export const initialMockDatabase: MockDatabase = {
  users: [
    { id: "usr-101", name: "Camila Ríos", document: "1085001201", email: "camila.rios@example.test", phone: "300 555 0101", club: "Sierra Precisión", status: "Activo" },
    { id: "usr-102", name: "Mateo Herrera", document: "1085001202", email: "mateo.herrera@example.test", phone: "300 555 0102", club: "Tiro Caribe", status: "Pendiente" },
    { id: "usr-103", name: "Valentina Acosta", document: "1085001203", email: "valentina.acosta@example.test", phone: "300 555 0103", club: "Sierra Precisión", status: "Activo" },
    { id: "usr-104", name: "Samuel Pardo", document: "1085001204", email: "samuel.pardo@example.test", phone: "300 555 0104", club: "Independiente", status: "Inactivo" },
    { id: "usr-105", name: "Mariana Díaz", document: "1085001205", email: "mariana.diaz@example.test", phone: "300 555 0105", club: "Tiro Caribe", status: "Activo" },
    { id: "usr-106", name: "Nicolás Vega", document: "1085001206", email: "nicolas.vega@example.test", phone: "300 555 0106", club: "Sierra Precisión", status: "Activo" },
  ],
  affiliations: [
    { id: "afi-201", name: "Mateo Herrera", document: "1085001202", type: "Afiliación nueva", requestedAt: "2025-03-05", status: "Pendiente" },
    { id: "afi-202", name: "Camila Ríos", document: "1085001201", type: "Renovación", requestedAt: "2025-03-02", status: "En revisión" },
    { id: "afi-203", name: "Mariana Díaz", document: "1085001205", type: "Afiliación nueva", requestedAt: "2025-02-27", status: "Aprobada" },
  ],
  cards: [
    { id: "car-301", member: "Camila Ríos", code: "LIT-2025-001", issued: "2025-01-15", expires: "2025-12-31", status: "Vigente" },
    { id: "car-302", member: "Mariana Díaz", code: "LIT-2025-002", issued: "2025-01-21", expires: "2025-12-31", status: "Vigente" },
    { id: "car-303", member: "Samuel Pardo", code: "LIT-2024-087", issued: "2024-01-10", expires: "2024-12-31", status: "Vencido" },
  ],
  weapons: [
    { id: "arm-401", owner: "Camila Ríos", type: "Pistola deportiva", brand: "Marca de muestra", serial: "MUE-1001", status: "Verificado" },
    { id: "arm-402", owner: "Mateo Herrera", type: "Rifle deportivo", brand: "Marca de muestra", serial: "MUE-1002", status: "En revisión" },
    { id: "arm-403", owner: "Nicolás Vega", type: "Pistola deportiva", brand: "Marca de muestra", serial: "MUE-1003", status: "Verificado" },
  ],
  tournaments: [
    { id: "tor-501", name: "Copa LITIMAG", modality: "Pistola 10 m", date: "2025-06-14", participants: 28, status: "Inscripciones abiertas" },
    { id: "tor-502", name: "Encuentro Caribe", modality: "Rifle 10 m", date: "2025-07-05", participants: 16, status: "Inscripciones abiertas" },
    { id: "tor-503", name: "Festival de precisión", modality: "Pistola 10 m", date: "2025-02-12", participants: 32, status: "Finalizado" },
  ],
  tournamentResults: [
    { id: "res-tor-01", tournament: "Copa LITIMAG", date: "2026-10-18", modality: "Pistola 10 m", winner: "Camila Ríos", score: 542 },
    { id: "res-tor-02", tournament: "Encuentro Caribe", date: "2026-09-20", modality: "Rifle 10 m", winner: "Mateo Herrera", score: 535 },
    { id: "res-tor-03", tournament: "Festival de precisión", date: "2026-08-15", modality: "Pistola 10 m", winner: "Valentina Acosta", score: 534 },
  ],
  clubs: [
    { id: "clu-601", name: "Sierra Precisión", manager: "Camila Ríos", city: "Santa Marta", members: 24, status: "Activo" },
    { id: "clu-602", name: "Tiro Caribe", manager: "Mateo Herrera", city: "Santa Marta", members: 18, status: "Activo" },
    { id: "clu-603", name: "Club Bahía", manager: "Mariana Díaz", city: "Ciénaga", members: 12, status: "En revisión" },
  ],
  reservations: [
    { id: "res-701", customer: "Laura Méndez", activity: "Paintball", date: "2025-06-20", time: "09:00", people: 8, status: "Confirmada" },
    { id: "res-702", customer: "Andrés León", activity: "Tiro deportivo", date: "2025-06-21", time: "11:00", people: 4, status: "Pendiente" },
    { id: "res-703", customer: "Equipo Horizonte", activity: "Paintball", date: "2025-06-22", time: "14:00", people: 14, status: "Confirmada" },
  ],
};
