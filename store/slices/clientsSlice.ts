// src/store/slices/clientsSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Client {
  id: string;
  name: string;
  email?: string;
  company?: string;
  createdAt: string;
}

const initialState: Client[] = [];

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    addClient: (state, action: PayloadAction<Omit<Client, "id" | "createdAt">>) => {
      state.push({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...action.payload,
      });
    },
  },
});

export const { addClient } = clientsSlice.actions;
export default clientsSlice.reducer;
