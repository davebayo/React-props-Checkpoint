// src/App.js
import React from "react";
import PlayersList from "./components/PlayersList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">FIFA Player Cards</h2>
      <PlayersList />
    </div>
  );
}

export default App;

