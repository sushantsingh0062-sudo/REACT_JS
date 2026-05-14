function Navbar({ favorites }) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-5xl font-bold">
          🍔 Local Eats Finder
        </h1>

        <button className="border border-green-500 px-5 py-2 rounded-xl text-green-600 font-bold">
          ❤️ Favorites ({favorites.length})
        </button>

      </div>
    </nav>
  );
}

export default Navbar;