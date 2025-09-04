"use client";

import { useAppSelector } from "../../store/hooks";

export default function ClientTiles() {
  const clients = useAppSelector((s) => s.clients);
  const episodes = useAppSelector((s) => s.episodes);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Clients</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((c) => {
          const nextEp = episodes
            .filter((ep) => ep.clientId === c.id)
            .sort((a, b) =>
               new Date(a.releaseDate!).getTime() - new Date(b.releaseDate!).getTime()
            )[0];

          return (
            <div
              key={c.id}
              className="bg-white rounded-xl shadow p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎧</span>
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-gray-500">
                    Next Ep: {nextEp ? nextEp.releaseDate : "—"}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
