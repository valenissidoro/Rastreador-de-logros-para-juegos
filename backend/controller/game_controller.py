from fastapi import APIRouter
from ..service.parser_service import build_game_from_html
from ..models.game_model import GameCreate
router = APIRouter(prefix="/games", tags=["games"])

@router.post("/")
def create_game(payload:GameCreate):
    return build_game_from_html(url=payload)

@router.get("/")
def get_all_games(payload: GameCreate):
    return ???