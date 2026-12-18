from pathlib import Path
from backend.models.game_model import Game, GameLibrary

GAMES = Path(__file__).resolve().parent / "games.json"

def get_game_by_url(url: str) -> Game | None:
    library = load_library()
    for game in library.games:
        if game.url == url:
            return game
    return None

def load_library()->GameLibrary:
    if not GAMES.exists():
        return GameLibrary()

    raw_text = GAMES.read_text(encoding="utf-8").strip()

    if not raw_text:
        return GameLibrary()

    return GameLibrary.model_validate_json(raw_text)

def save_library(Library: GameLibrary) -> None:
    GAMES.parent.mkdir(parents=True, exist_ok=True)
    GAMES.write_text(Library.model_dump_json(indent=2),encoding="utf-8")

def save_game(game:Game)->Game:
    library = load_library()
    for index, existing_game in enumerate(library.games):
        if existing_game.url == game.url:
            library.games[index] = game
            save_library(library)
            return game

    library.games.append(game)
    save_library(library)
    return game

def delete_game(url:str):
    library = load_library()
    for index, existing_game in enumerate(library.games):
        if existing_game.url == url:
            library.games.pop(index)
            save_library(library)
            return True
    return False