import { createContext, useState } from "react";

const FavoriteContext = createContext();

function FavoriteProvider({ children }) {

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {

    if (favorites.includes(id)) {

      setFavorites(
        favorites.filter((item) => item !== id)
      );

    } else {

      setFavorites([...favorites, id]);

    }
  };

  return (

    <FavoriteContext.Provider
      value={{
        favorites,
        toggleFavorite,
      }}
    >

      {children}

    </FavoriteContext.Provider>
  );
}

FavoriteProvider.Context = FavoriteContext;

export default FavoriteProvider;