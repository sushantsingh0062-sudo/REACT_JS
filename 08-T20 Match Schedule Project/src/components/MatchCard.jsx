import StatusBadge from "./StatusBadge";

function MatchCard({
  match,
  isPinned,
  togglePin,
}) {

  return (

    <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300 border border-gray-800">

      <img
        src={match.image}
        alt=""
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <div className="flex justify-between items-center mb-5">

          <StatusBadge status={match.status} />

          <button
            onClick={() =>
              togglePin(match.id)
            }
            className={`px-4 py-2 rounded-xl text-sm font-bold transition
            ${
              isPinned
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >

            {isPinned
              ? "Unpin"
              : "📌 Pin Match"}

          </button>

        </div>

        <h1 className="text-3xl font-bold text-white mb-4">

          <span className="text-blue-400">

            {match.team1}

          </span>

          <span className="text-green-400 mx-2">

            vs

          </span>

          <span className="text-yellow-400">

            {match.team2}

          </span>

        </h1>

        <h2 className="text-gray-300 text-lg mb-3">

          📅 {match.date}

        </h2>

        <h3 className="text-gray-400">

          🏟️ {match.stadium}

        </h3>

      </div>

    </div>
  );
}

export default MatchCard;