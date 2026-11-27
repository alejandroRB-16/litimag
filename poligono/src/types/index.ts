export type RouteArea = "public" | "member" | "admin";

export type AppRoute = {
  path: string;
  title: string;
  description: string;
  area: RouteArea;
  section: string;
};

export type MockRecord = {
  id: string;
  [key: string]: string | number;
};

export type MockCollection =
  | "users"
  | "affiliations"
  | "cards"
  | "weapons"
  | "tournaments"
  | "clubs"
  | "reservations";

export type TournamentResult = {
  id: string;
  tournament: string;
  date: string;
  modality: string;
  winner: string;
  score: number;
};

export type MockDatabase = Record<MockCollection, MockRecord[]> & {
  tournamentResults: TournamentResult[];
};

export type TableColumn = {
  key: string;
  label: string;
};
