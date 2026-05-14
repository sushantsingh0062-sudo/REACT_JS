import { useContext } from "react";

import matches from "../data/matches.json";

import Navbar from "../components/Navbar";

import MatchCard from "../components/MatchCard";

import Sidebar from "../components/Sidebar";

import { MatchContext }
from "../Context/MatchContext";

function Home() {

  const {
    pinnedMatches,
    togglePin,
  } = useContext(MatchContext);

  const pinnedData =
    matches.filter((match) =>
      pinnedMatches.includes(match.id)
    );

  return (

    <div className="min-h-screen bg-gray-950">

      <Navbar
        totalPinned={
          pinnedMatches.length
        }
      />

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="text-center mb-14">

          <h1 className="text-6xl font-bold text-white mb-5">

            T20 Match Schedule

          </h1>

          <p className="text-gray-400 text-2xl">

            Track upcoming cricket matches 🏏

          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">

            {matches.map((match) => (

              <MatchCard
                key={match.id}
                match={match}
                isPinned={
                  pinnedMatches.includes(
                    match.id
                  )
                }
                togglePin={togglePin}
              />

            ))}

          </div>

          <Sidebar matches={pinnedData} />

        </div>

      </div>

    </div>
  );
}

export default Home;