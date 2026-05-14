import Home from "./Pages/Home";
import MatchProvider from "./Context/MatchContext";

function App() {
  return (
    <MatchProvider>
      <Home />
    </MatchProvider>
  );
}

export default App;