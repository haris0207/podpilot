// src/store/slices/episodesSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type EpisodeStatus = "idea" | "recording" | "editing" | "scheduled" | "published";

export interface Episode {
  id: string;
  clientId: string;
  title: string;
  description?: string;
  releaseDate?: string;
  status: EpisodeStatus;
}

const initialState: Episode[] = [];

const episodesSlice = createSlice({
  name: "episodes",
  initialState,
  reducers: {
    addEpisode: (
      state,
      action: PayloadAction<Omit<Episode, "id" | "status"> & { status?: EpisodeStatus }>
    ) => {
      state.push({
        id: crypto.randomUUID(),
        status: action.payload.status ?? "idea",
        ...action.payload,
      });
    },
  },
});

export const { addEpisode } = episodesSlice.actions;
export default episodesSlice.reducer;
