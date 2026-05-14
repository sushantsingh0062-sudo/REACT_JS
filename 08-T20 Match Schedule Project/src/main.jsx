import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import MatchProvider
from "./Context/MatchContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <MatchProvider>

      <App />

    </MatchProvider>

  </React.StrictMode>
);