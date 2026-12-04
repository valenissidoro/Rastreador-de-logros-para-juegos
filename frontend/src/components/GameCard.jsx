import './GameCard.css';
export default function GameCard({game, onSelect}){
    return(
        <li className='gameCard' onClick={onSelect}>
            <div>
                {game.title}
            </div>
        </li>
    );
}