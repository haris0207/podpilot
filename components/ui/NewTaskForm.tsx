// components/ui/NewTaskForm.tsx
"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addTask } from "../../store/slices/tasksSlice";
import { Button } from "./button";
import { Input } from "./input";

export default function NewTaskForm({
  onDone,
  onCancel,
}: {
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const dispatch = useAppDispatch();
  const clients = useAppSelector((s) => s.clients);
  const episodes = useAppSelector((s) => s.episodes);

  const [clientId, setClientId] = useState("");
  const [episodeId, setEpisodeId] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !clientId) return;

    dispatch(addTask({ clientId, episodeId: episodeId || undefined, title, dueDate }));
    setClientId("");
    setEpisodeId("");
    setTitle("");
    setDueDate("");
    onDone?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select
        value={clientId}
        onChange={(e) => setClientId(e.target.value)}
        className="w-full border rounded-md p-2"
        required
      >
        <option value="">Select Client</option>
        {clients.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        value={episodeId}
        onChange={(e) => setEpisodeId(e.target.value)}
        className="w-full border rounded-md p-2"
      >
        <option value="">Optional: Link to Episode</option>
        {episodes
          .filter((ep) => ep.clientId === clientId)
          .map((ep) => (
            <option key={ep.id} value={ep.id}>
              {ep.title}
            </option>
          ))}
      </select>

      <Input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <Input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">Save Task</Button>
      </div>
    </form>
  );
}
