function Navbar({ totalPinned }) {

  return (

    <nav className="bg-black shadow-xl">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold text-green-400">

          🏏 T20 Match Tracker

        </h1>

        <button className="bg-green-500 hover:bg-green-600 transition px-5 py-3 rounded-2xl text-white font-bold">

          📌 Pinned Matches ({totalPinned})

        </button>

      </div>

    </nav>
  );
}

export default Navbar;