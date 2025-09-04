// components/ui/UpcomingEpisodes.tsx
"use client";

import { useAppSelector } from "../../store/hooks";

export default function UpcomingEpisodes() {
  const episodes = useAppSelector((s) => s.episodes);
  const clients = useAppSelector((s) => s.clients);

  // filter episodes with future releaseDate & sort ascending
  const upcoming = episodes
    .filter((ep) => ep.releaseDate && new Date(ep.releaseDate) >= new Date())
    .sort(
      (a, b) =>
        new Date(a.releaseDate!).getTime() - new Date(b.releaseDate!).getTime()
    )
    .slice(0, 5); // show only next 5

  if (!upcoming.length) {
    return (
      <div>
        <h2 className="text-lg font-semibold mb-3">Upcoming Episodes</h2>
        <div className="bg-white rounded-xl shadow p-6 text-gray-500">
          No upcoming episodes
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Upcoming Episodes</h2>
      <div className="bg-white rounded-xl shadow divide-y">
        {upcoming.map((ep) => {
          const clientName =
            clients.find((c) => c.id === ep.clientId)?.name || "Unknown client";

          return (
            <button
              key={ep.id}
              className="w-full text-left px-4 py-3 flex justify-between hover:bg-gray-50"
              onClick={() => alert(`Open modal for ${ep.title}`)}
            >
              <div>
                <p className="font-medium">{ep.title}</p>
                <p className="text-sm text-gray-500">{clientName}</p>
              </div>
              <span className="text-sm text-gray-400">{ep.releaseDate}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
