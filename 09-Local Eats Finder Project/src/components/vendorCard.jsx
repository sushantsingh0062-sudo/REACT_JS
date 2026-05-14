function VendorCard({
  vendor,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

      <div className="relative">

        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-52 object-cover"
        />

        <span className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
          {vendor.category}
        </span>

      </div>

      <div className="p-5">

        <h1 className="text-2xl font-bold mb-2">
          {vendor.name}
        </h1>

        <h2 className="text-gray-500 mb-4">
          {vendor.items}
        </h2>

        <div className="flex justify-between mb-5">

          <h3>⭐ {vendor.rating}</h3>

          <h3>📍 {vendor.distance} km</h3>

          <h3>🕒 {vendor.time}</h3>

        </div>

        <button
          onClick={() => onToggleFavorite(vendor.id)}
          className={`w-full py-3 rounded-xl font-bold
          ${
            isFavorite
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {isFavorite
            ? "❤️ Favorited"
            : "🤍 Add To Favorites"}
        </button>

      </div>
    </div>
  );
}

export default VendorCard;