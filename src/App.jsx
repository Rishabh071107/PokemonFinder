import React, { useState } from "react";
import "./App.css";
function PokemonFetcher() {
  const [pokemonName, setPokemonName] = useState("");
  const [pokemonData, setPokemonData] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setError("");
      setPokemonData(null);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error("Could not fetch resource");
      }

      const data = await response.json();
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }} className="container">
      <h2>Pokémon Finder</h2>

      <input
        type="text"
        placeholder="Enter Pokémon name"
        value={pokemonName}
        onChange={(e) => setPokemonName(e.target.value)}
        style={{
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid gray",
          marginRight: "8px",
        }}
      />
      <button
        onClick={fetchData}
        
      >
        Search
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {pokemonData && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={pokemonData.sprites.front_default}
            alt={pokemonData.name}
            style={{ display: "block", margin: "auto" }}
          />
          <p>Height: {pokemonData.height} decimetres</p>
          <p>Weight: {pokemonData.weight} hectograms</p>
          <p>
            <strong>Types:</strong>{" "}
            {pokemonData.types.map((t) => t.type.name).join(", ")}
          </p>
          <p>
            <strong>Abilities:</strong>{" "}
            {pokemonData.abilities.map((a) => a.ability.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default PokemonFetcher;
