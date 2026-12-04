from fastapi import APIRouter
from ..service.parser_service import create_and_save_game
from ..service.loader_service import get_all_games
from ..models.game_model import GameCreate

router = APIRouter(prefix="/games", tags=["games"])


@router.post("/")
async def create_game(payload: GameCreate):
    return await create_and_save_game(url=payload.url)


@router.get("/")
def get_games():
    return get_all_games().games
