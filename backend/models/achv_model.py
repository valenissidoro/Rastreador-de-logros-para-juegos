from enum import StrEnum
from pydantic import BaseModel, field_validator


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
    DLCRequired = "DLC REQUIRED"
    ONLINEREQUIRED = "ONLINE REQUIRED"

KNOWN_TAGS: set[str] = {t.value for t in Tags}

class Achv(BaseModel):
    id: int
    title: str
    tag: list[Tags | str] = []
    description: str
    guide: str
    unlocked: bool = False

    @field_validator("tag", mode="before")
    @classmethod
    def normalize_tags(cls, values: list[str]) -> list[Tags | str]:
        result = []
        for v in values:
            clean = v.strip().upper()
            try:
                result.append(Tags(clean))
            except ValueError:
                KNOWN_TAGS.add(clean)
                result.append(clean)
        return result
