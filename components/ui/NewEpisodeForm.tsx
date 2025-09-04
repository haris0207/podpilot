// components/ui/NewEpisodeForm.tsx
"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addEpisode } from "../../store/slices/episodesSlice";
import { Button } from "./button";
import { Input } from "./input";

export default function NewEpisodeForm({
  onDone,
  onCancel,
}: {
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const dispatch = useAppDispatch();
  const clients = useAppSelector((s) => s.clients);

  const [clientId, setClientId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [releaseDate, setReleaseDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !clientId) return;

    dispatch(addEpisode({ clientId, title, description, releaseDate }));
    setClientId("");
    setTitle("");
    setDescription("");
    setReleaseDate("");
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

      <Input
        placeholder="Episode Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border rounded-md p-2"
      />

      <Input
        type="date"
        value={releaseDate}
        onChange={(e) => setReleaseDate(e.target.value)}
      />

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">Save Episode</Button>
      </div>
    </form>
  );
}
