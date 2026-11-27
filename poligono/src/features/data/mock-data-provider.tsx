"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { initialMockDatabase } from "@/mocks/database";
import type { MockCollection, MockDatabase, MockRecord } from "@/types";

type MockDataContextValue = {
  database: MockDatabase;
  createRecord: (collection: MockCollection, values: Omit<MockRecord, "id">) => void;
  updateRecord: (collection: MockCollection, id: string, values: Partial<MockRecord>) => void;
  deleteRecord: (collection: MockCollection, id: string) => void;
};

const MockDataContext = createContext<MockDataContextValue | null>(null);

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const [database, setDatabase] = useState<MockDatabase>(initialMockDatabase);

  const createRecord = useCallback((collection: MockCollection, values: Omit<MockRecord, "id">) => {
    const id = `demo-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setDatabase((current) => ({
      ...current,
      [collection]: [{ id, ...values }, ...current[collection]],
    }));
  }, []);

  const updateRecord = useCallback((collection: MockCollection, id: string, values: Partial<MockRecord>) => {
    setDatabase((current) => ({
      ...current,
      [collection]: current[collection].map((record) =>
        record.id === id ? { ...record, ...values } : record,
      ),
    }));
  }, []);

  const deleteRecord = useCallback((collection: MockCollection, id: string) => {
    setDatabase((current) => ({
      ...current,
      [collection]: current[collection].filter((record) => record.id !== id),
    }));
  }, []);

  const value = useMemo(
    () => ({ database, createRecord, updateRecord, deleteRecord }),
    [database, createRecord, updateRecord, deleteRecord],
  );

  return <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>;
}

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) throw new Error("useMockData debe usarse dentro de MockDataProvider.");
  return context;
}
