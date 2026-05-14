function Filter({
  distance,
  setDistance,
  rating,
  setRating,
  sortBy,
  setSortBy,
}) {

  return (

    <div className="max-w-7xl mx-auto bg-white p-6 rounded-2xl shadow-md mt-8 mb-8">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Distance */}

        <div>

          <h2 className="font-bold mb-2">
            Filter By Distance
          </h2>

          <select
            value={distance}
            onChange={(e) =>
              setDistance(e.target.value)
            }
            className="w-full border p-3 rounded-xl"
          >

            <option value="All">
              All Distances
            </option>

            <option value="2">
              Under 2 KM
            </option>

            <option value="4">
              Under 4 KM
            </option>

          </select>

        </div>

        {/* Rating */}

        <div>

          <h2 className="font-bold mb-2">
            Filter By Rating
          </h2>

          <select
            value={rating}
            onChange={(e) =>
              setRating(e.target.value)
            }
            className="w-full border p-3 rounded-xl"
          >

            <option value="All">
              All Ratings
            </option>

            <option value="4">
              4+
            </option>

            <option value="4.5">
              4.5+
            </option>

          </select>

        </div>

        {/* Sort */}

        <div>

          <h2 className="font-bold mb-2">
            Sort By
          </h2>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="w-full border p-3 rounded-xl"
          >

            <option value="Nearest">
              Nearest First
            </option>

            <option value="Highest">
              Highest Rating
            </option>

          </select>

        </div>

      </div>
    </div>
  );
}

export default Filter;