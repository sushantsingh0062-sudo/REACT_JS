function Sidebar({ matches }) {

  return (

    <div className="bg-black rounded-3xl p-6 shadow-2xl">

      <h1 className="text-3xl font-bold text-green-400 mb-6">

        📌 Pinned Matches

      </h1>

      {matches.length === 0 ? (

        <p className="text-gray-400">

          No Matches Pinned

        </p>

      ) : (

        matches.map((match) => (

          <div
            key={match.id}
            className="border-b border-gray-700 py-4"
          >

            <h2 className="text-white font-bold text-lg">

              {match.team1} vs {match.team2}

            </h2>

            <p className="text-gray-400">

              {match.date}

            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default Sidebar;