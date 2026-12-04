from enum import StrEnum
from pydantic import BaseModel

class Tags(StrEnum):
    Story = "STORY"
    Missable = "MISSABLE"
    Grind = "GRIND"
    Unmissable = "UNMISSABLE"
    Collectable = "COLLECTABLE"
    RNG = "RNG"
    Multiplayer = "MULTIPLAYER ONLY"
    TimeLimited = "TIME LIMITED"
    Buggy = "BUGGY"
    Stackable = "STACKABLE"
    TwoController = "2 CONTROLLERS"
    ThreeController = "3 CONTROLLERS"
    DifficultySpecific = "DIFFICULTY SPECIFIC"
    PostGame = "POST GAME"
    SideQuest = "SIDE QUEST"
    DLCRequired = "DLC Required"
    ONLINEREQUIRED = "ONLINE REQUIRED"

class Achv(BaseModel):
    id: int
    title: str
    tag: list[Tags] = []
    description: str
    guide: str
    unlocked: bool = False
