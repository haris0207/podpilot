"use client";

import ClientTiles from "./ClientTiles";
import OverviewCards from "./OverviewCards";
import UpcomingEpisodes from "./UpcomingEpisodes";



export default function Dashboard() {
  return (
   <div className="space-y-6">
          <OverviewCards />
          <ClientTiles />
          <UpcomingEpisodes />
      
    </div>
  );
}
