// src/store/store.ts
"use client";

import { configureStore } from "@reduxjs/toolkit";
import clientsReducer from "./slices/clientsSlice";
import episodesReducer from "./slices/episodesSlice";
import tasksReducer from "./slices/tasksSlice";

export const store = configureStore({
  reducer: {
    clients: clientsReducer,
    episodes: episodesReducer,
    tasks: tasksReducer,
  },
});

// types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
