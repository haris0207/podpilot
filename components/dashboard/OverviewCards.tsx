// components/ui/OverviewCards.tsx
"use client";

import { useAppSelector } from "../../store/hooks";
import { Calendar, Clock, ListChecks } from "lucide-react";

export default function OverviewCards() {
  const episodes = useAppSelector((s) => s.episodes);
  const tasks = useAppSelector((s) => s.tasks);

  const now = new Date();

  // episodes count
  const totalEpisodes = episodes.length;

  // scheduled this week
  const startOfWeek = new Date();
  startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7); // Saturday

  const scheduledThisWeek = episodes.filter(
    (ep) =>
      ep.releaseDate &&
      new Date(ep.releaseDate) >= startOfWeek &&
      new Date(ep.releaseDate) < endOfWeek
  ).length;

  // overdue tasks
  const overdueTasks = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < now
  ).length;

  const cards = [
    { title: "Total Episodes", value: totalEpisodes, icon: ListChecks },
    { title: "Scheduled This Week", value: scheduledThisWeek, icon: Calendar },
    { title: "Overdue Tasks", value: overdueTasks, icon: Clock },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map(({ title, value, icon: Icon }) => (
        <div
          key={title}
          className="bg-white rounded-xl shadow p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-semibold">{value}</p>
          </div>
          <Icon className="h-8 w-8 text-gray-400" />
        </div>
      ))}
    </div>
  );
}
