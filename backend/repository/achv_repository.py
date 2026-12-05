from pathlib import Path
from backend.models.game_model import Game
from backend.models.achv_model import Achv
from backend.repository.game_repository import load_library, get_game_by_url

GAMES = Path(__file__).resolve().parent / "games.json"

def get_achv_by_game(game: Game)-> list[Achv]:
    return game.achievements

def get_achv_by_title(game:Game, title:str) -> Achv| None:
    for ach in game.achievements:
        if ach.title.strip().lower() == title.strip().lower():
            return ach 
