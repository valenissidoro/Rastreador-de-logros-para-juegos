from fastapi import APIRouter, HTTPException
from ..service.parser_service import create_and_save_game
from ..service.loader_service import get_all_games, get_game_with_url, save_game_service, delete_game_by_url
from ..models.game_model import GameCreate

router = APIRouter(prefix="/games", tags=["games"])


@router.post("/")
async def create_game(payload: GameCreate):
    return await create_and_save_game(url=payload.url)


@router.get("/")
def get_games():
    return get_all_games().games


@router.patch("/achievements/{achvId}")
def toggle_achievement(achvId: int, url: str):
    game = get_game_with_url(url)
    if not game:
        raise HTTPException(status_code=404, detail="No se encontro el juego")

    for ach in game.achievements:
        if ach.id == achvId:
            ach.unlocked = not ach.unlocked
            save_game_service(game)
            return ach
    raise HTTPException(status_code=404, detail="No se encontro el logro")

@router.delete("/{game_url}")
def delete_game(game_url:str):
    game = get_game_with_url(game_url)
    if not game:
        raise HTTPException(status_code=404, detail="No se encontro el juego")
    return delete_game_by_url(url=game_url)