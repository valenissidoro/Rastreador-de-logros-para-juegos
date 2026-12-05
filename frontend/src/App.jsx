
import AchvCard from './components/AchvCard'; 
import GameCard from './components/GameCard';
import UrlBox from './components/UrlBox';
import { useState, useEffect } from 'react';

export default function MyApp() {         // export default define la funcion principal. todo el resto es solo function
  
  const [games, setGames] = useState([]);
  const [selected_game, setSelectedGame] = useState(null);
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false);
  const activeGame = games.find((game) => game.url === selected_game);

  useEffect(()=>{
    async function loadGames() {
      try {
        const response = await fetch('http://127.0.0.1:8000/games/');
        if(!response.ok){
          throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        setGames(data)
      }
      catch(error) {
        console.error('Error al cargar los juegos:', error)
      }
    }
    loadGames();
  }, []);

  async function handleClickedAchievement(achvId){
    
    try {
      await fetch(
          `http://localhost:8000/games/achievements/${achvId}?url=${encodeURIComponent(activeGame.url)}`,
          { method: "PATCH" }
);
    }
    catch(error){
      console.error('Error al guardar el progreso', error);
    }

    setGames(games.map((game)=> game.url === selected_game ?
      {...game, achievements: game.achievements.map((achv)=> achv.id === achvId ?
        {...achv, unlocked: !achv.unlocked} : achv)} : game))
      }
    
  async function handleNewUrl(e){
    e.preventDefault()
    const trimmedUrl = url.trim()
    if (!url.trim() || games.some((g) => g.url === url)) return;
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/games/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const newGame = await response.json();
      setGames((prevGames) => [...prevGames, newGame]);
      setUrl('');
    } catch (error) {
      console.error('Error al agregar el juego:', error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-gray-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-center text-3xl font-bold tracking-tight text-white">
          Rastreador de Logros
        </h1>
        <h2 className="mb-6 text-center text-lg font-medium text-gray-400">
          Juegos
        </h2>

        <form onSubmit={handleNewUrl} className="mb-8 flex items-center gap-3">
          <UrlBox onChange={setUrl} value={url} />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Buscando guía...' : 'Agregar Nuevo Juego'}
          </button>
        </form>

        <ul className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <GameCard
              key={game.url}
              game={game}
              onSelect={() => setSelectedGame(game.url)}
            />
          ))}
        </ul>

        {activeGame && (
          <AchvCard
            achievements={activeGame.achievements}
            onToggle={handleClickedAchievement}
          />
        )}
      </div>
    </div>
  );
}

