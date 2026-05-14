import { useState } from "react";

import vendors from "../data/vendors.json";

import Navbar from "../components/Navbar";
import Filter from "../components/Filter";
import VendorCard from "../components/vendorCard";

function Home() {

  const [favorites, setFavorites] = useState([]);

  const [distance, setDistance] = useState("All");

  const [rating, setRating] = useState("All");

  const [sortBy, setSortBy] = useState("Nearest");

  const toggleFavorite = (id) => {

    if (favorites.includes(id)) {

      setFavorites(
        favorites.filter((item) => item !== id)
      );

    } else {

      setFavorites([...favorites, id]);

    }
  };

  let filteredVendors = [...vendors];

  // Distance Filter

  if (distance !== "All") {

    filteredVendors = filteredVendors.filter(
      (vendor) => vendor.distance <= Number(distance)
    );
  }

  // Rating Filter

  if (rating !== "All") {

    filteredVendors = filteredVendors.filter(
      (vendor) => vendor.rating >= Number(rating)
    );
  }

  // Sorting

  if (sortBy === "Nearest") {

    filteredVendors.sort(
      (a, b) => a.distance - b.distance
    );

  } else if (sortBy === "Highest") {

    filteredVendors.sort(
      (a, b) => b.rating - a.rating
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar favorites={favorites} />

      <div className="text-center py-10">

        <h1 className="text-5xl font-bold mb-4">
          Discover Local Street Food
        </h1>

        <h2 className="text-gray-500 text-xl">
          Find your favorite food stalls and cafes near you 🌮
        </h2>

      </div>

      <Filter
        distance={distance}
        setDistance={setDistance}
        rating={rating}
        setRating={setRating}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 pb-10">

        {filteredVendors.map((vendor) => (

          <VendorCard
            key={vendor.id}
            vendor={vendor}
            isFavorite={favorites.includes(vendor.id)}
            onToggleFavorite={toggleFavorite}
          />

        ))}

      </div>
    </div>
  );
}

export default Home;