import './App.css'
import AchvCard from './components/AchvCard'; 
import GameCard from './components/GameCard';
import { useState } from 'react';

export default function MyApp() {         // export default define la funcion principal. todo el resto es solo function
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
        url: "https://psn.com/Im-a-Cat",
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
  
  const [selected_game, setSelectedGame] = useState(null)
 
  return (
    <div>
      <h1>Rastreador de Logros</h1>
      <h2>Juegos</h2>
      <ul>
        {listGames.map((game) =>(
          <GameCard key={game.url} game={game} onSelect={()=>setSelectedGame(game)}/>
        ))}
      </ul> 
      {selected_game && (<AchvCard achievements={selected_game.achievements}/>
    )} 
    </div>
  );
}

