import { createContext, useState } from "react";

export const MatchContext = createContext();

function MatchProvider({ children }) {

  const [pinnedMatches, setPinnedMatches] = useState([]);

  const togglePin = (id) => {

    if (pinnedMatches.includes(id)) {

      setPinnedMatches(
        pinnedMatches.filter((item) => item !== id)
      );

    } else {

      setPinnedMatches([
        ...pinnedMatches,
        id,
      ]);

    }
  };

  return (
    <MatchContext.Provider
      value={{
        pinnedMatches,
        togglePin,
      }}
    >
      {children}
    </MatchContext.Provider>
  );
}

export default MatchProvider;