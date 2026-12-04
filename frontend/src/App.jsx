import './App.css'
import AchvCard from './components/AchvCard'; 
import GameCard from './components/GameCard';
import UrlBox from './components/UrlBox';
import { useState } from 'react';
const listGames = [
    {
        title: "Im a Cat",
        url: "https://psn.com/Im-a-Cat",
        achievements: [ 
        {   
            id:1,
            title: 'Jumping',
            tag: ["MISSABLE", "STORY"],
            description: "Jump",
            guide: "jump",
            unlocked: false
        },
        {
            id:2,
            title: 'Swimming',
            tag: ["STORY"],
            description: "Swim",
            guide: "Swim",
            unlocked: false
            
        }]
    },
    {
        title: "Jumping",
        url: "https://psnprofiles.com/guide/26315-phantom-blade-zero-trophy-guide",
        achievements: [ 
        {   
            id:1,
            title: 'Swiming',
            tag: ["STORY"],
            description: "Jump",
            guide: "jump",
            unlocked: true
        },
        {
            id:2,
            title: 'Run',
            tag: [],
            description: "Swim",
            guide: "Swim",
            unlocked: false
            
        }]
    }
  ]

export default function MyApp() {         // export default define la funcion principal. todo el resto es solo function
  
  const [games, setGames] = useState(listGames);
  const [selected_game, setSelectedGame] = useState(null);
  const [url, setUrl] = useState('')
  const activeGame = games.find((game) => game.url === selected_game);

  function handleClickedAchievement(achvid){

    setGames(games.map((game)=> game.url === selected_game ?
      {...game, achievements: game.achievements.map((achv)=> achv.id === achvid ?
        {...achv, unlocked: !achv.unlocked} : achv)} : game))
      }
    
  function handleNewUrl(e){
    e.preventDefault()
    if (!url.trim() || games.some((g) => g.url === url)) return;
    const newGame = {title: "NewMockGame",
                    url: url,
                    achievements: [
                      {
                            id:1,
                            title: 'Jumping',
                            tag: ["MISSABLE", "STORY"],
                            description: "Jump",
                            guide: "jump",
                            unlocked: false
                        },
                        {
                            id:2,
                            title: 'Swimming',
                            tag: ["STORY"],
                            description: "Swim",
                            guide: "Swim",
                            unlocked: false
                            
                        }
                    ]
               }
    setGames([...games, newGame] )
    setUrl('')
  }
  return (
    <div>
      <h1>Rastreador de Logros</h1>
      <h2>Juegos</h2>
      <form onSubmit={handleNewUrl}>
        <UrlBox onChange={setUrl} value={url} />
        <button type='submit'>
          Agregar Nuevo Juego
        </button>
      </form>
      <ul>
        {games.map((game) =>(
          <GameCard key={game.url} game={game} onSelect={()=>setSelectedGame(game.url)}/>
        ))}
      </ul> 
      {activeGame && (<AchvCard achievements={activeGame.achievements} onToggle={handleClickedAchievement}/>
    )} 
    </div>
  );
}

