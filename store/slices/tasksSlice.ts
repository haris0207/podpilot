// src/store/slices/tasksSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  clientId: string;
  episodeId?: string;
  title: string;
  dueDate?: string;
  status: TaskStatus;
}

const initialState: Task[] = [];

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (
      state,
      action: PayloadAction<Omit<Task, "id" | "status"> & { status?: TaskStatus }>
    ) => {
      state.push({
        id: crypto.randomUUID(),
        status: action.payload.status ?? "todo",
        ...action.payload,
      });
    },
  },
});

export const { addTask } = tasksSlice.actions;
export default tasksSlice.reducer;
