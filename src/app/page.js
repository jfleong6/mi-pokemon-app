"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Añade este nuevo estado al principio de tu componente
  const [darkMode, setDarkMode] = useState(false);

  // 2. Añade esta función para cambiar el modo
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        // 1. Generamos un número aleatorio entre 0 y 1000
        const randomOffset = Math.floor(Math.random() * 1000);

        // 2. Usamos ese offset en la URL de la API
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${randomOffset}`
        );
        const data = await response.json();

        const detallesPromises = data.results.map(async (p) => {
          const res = await fetch(p.url);
          return res.json();
        });

        const resultadosCompletos = await Promise.all(detallesPromises);
        setPokemons(resultadosCompletos);
        setLoading(false);
      } catch (error) {
        console.error("Error cargando Pokémon:", error);
      }
    };
    fetchPokemons();
  }, []);

  const reproducirVoz = (url) => {
    if (!url) return alert("Este Pokémon no tiene audio disponible");
    const audio = new Audio(url);
    const boton = document.getElementById("btn-audio");

    boton.disabled = true;
    audio.play();
    audio.onended = () => {
      boton.disabled = false;
    };
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 text-black dark:text-white transition-colors duration-500 flex flex-col">
      <header className="bg-blue-600 dark:bg-slate-900 p-4 shadow-md flex justify-between items-center px-8 transition-colors duration-500">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔴</span>
          <h1 className="text-white font-black tracking-tighter text-xl">
            POKÉDEX NEXT
          </h1>
        </div>

        <button
          onClick={toggleDarkMode}
          className="bg-white dark:bg-slate-700 p-2 rounded-full shadow-lg hover:scale-110 transition-all"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>
      {/* SECCIÓN 1: El Carrousel Animado */}
      <section className="h-72 w-full bg-white dark:bg-slate-900 border-b dark:border-slate-800 shadow-sm overflow-hidden flex flex-col relative transition-colors duration-500">
        <h2 className="p-4 font-bold text-center text-blue-600 z-10 bg-white">
          Pokémon disponibles (Carrusel Animado)
        </h2>

        {/* Contenedor de la animación */}
        <div className="flex items-center h-full">
          {loading ? (
            <p className="text-center w-full">Cargando Pokédex...</p>
          ) : (
            <div className="flex animate-infinite-scroll hover:[animation-play-state:paused] cursor-pointer">
              {/* Duplicamos la lista para que el scroll sea infinito y fluido */}
              {[...pokemons, ...pokemons].map((pokemon, index) => (
                <div
                  key={`${pokemon.id}-${index}`}
                  onClick={() => setPokemonSeleccionado(pokemon)}
                  className="w-40 h-48 mx-4 bg-slate-100 rounded-xl flex flex-col items-center justify-center hover:scale-110 transition-transform border-2 border-transparent hover:border-blue-400 p-4 shadow-sm"
                >
                  <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className="w-24 h-24"
                  />
                  <p className="capitalize font-bold text-sm mt-2">
                    {pokemon.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECCIÓN 2: Detalles (Se muestra solo si hay uno seleccionado) */}
      <section className="flex-1 p-6 md:p-10 flex justify-center items-start">
        {!pokemonSeleccionado ? (
          <div className="mt-20 flex flex-col items-center justify-center border-4 border-dashed border-slate-200 p-20 rounded-3xl text-slate-400">
            <p className="text-2xl font-light">
              Haz clic en un Pokémon para ver su poder
            </p>
          </div>
        ) : (
          <div className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-3xl shadow-2xl dark:border-slate-700 overflow-hidden border border-slate-100 animate-in fade-in zoom-in transition-colors duration-500">
            <div className="bg-blue-600 p-4 text-white text-center">
              <h2 className="text-3xl font-black capitalize tracking-widest">
                {pokemonSeleccionado.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
              {/* Columna Izquierda: Imagen y Audio */}
              <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-700 rounded-2xl p-6">
                <img
                  src={
                    pokemonSeleccionado.sprites.other["official-artwork"]
                      .front_default
                  }
                  alt={pokemonSeleccionado.name}
                  className="w-72 h-72 object-contain drop-shadow-2xl"
                />
                <button
                  id="btn-audio"
                  onClick={() =>
                    reproducirVoz(pokemonSeleccionado.cries?.latest)
                  }
                  className="mt-6 flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:shadow-none transition-all active:scale-95"
                >
                  <span>REPRODUCIR GRITO</span>
                  <span className="text-xl">🔊</span>
                </button>
              </div>

              {/* Columna Derecha: Datos Técnicos */}
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-blue-500 text-xs font-bold uppercase">
                      Peso
                    </p>
                    <p className="text-2xl font-black">
                      {pokemonSeleccionado.weight / 10} kg
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-blue-500 text-xs font-bold uppercase">
                      Altura
                    </p>
                    <p className="text-2xl font-black">
                      {pokemonSeleccionado.height / 10} m
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <span className="w-2 h-6 bg-blue-600 rounded-full"></span>{" "}
                    Habilidades
                  </h4>
                  <div className="flex gap-2 flex-wrap">
                    {pokemonSeleccionado.abilities.map((a) => (
                      <span
                        key={a.ability.name}
                        className="bg-slate-800 text-white px-4 py-1 rounded-lg text-sm capitalize font-medium"
                      >
                        {a.ability.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <span className="w-2 h-6 bg-blue-600 rounded-full"></span>{" "}
                    Juegos
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 dark:bg-slate-700 p-4 rounded-xl border border-slate-100 max-h-24 overflow-y-auto italic">
                    {pokemonSeleccionado.game_indices
                      .map((g) => g.version.name)
                      .join(", ")}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <span className="w-2 h-6 bg-blue-600 rounded-full"></span>{" "}
                    Movimientos Principales
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {pokemonSeleccionado.moves.slice(0, 6).map((m) => (
                      <div
                        key={m.move.name}
                        className="bg-white border border-slate-200 px-3 py-2 rounded-md text-xs capitalize text-slate-700 shadow-sm"
                      >
                        {m.move.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
