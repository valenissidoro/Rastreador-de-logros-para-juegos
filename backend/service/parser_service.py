from bs4 import BeautifulSoup
from backend.models.achv_model import Achv
from backend.models.game_model import Game
from backend.service.loader_service import get_html_from_url
from backend.repository.game_repository import save_game
import asyncio

url = (
    "https://psnprofiles.com/guide/20905-sea-of-stars-dawn-of-equinox-dlc-trophy-guide"
)

def get_html_from_response(response):
    html = BeautifulSoup(response, "html.parser")
    return html


def get_achv_from_html(html):
    achievements = []
    section = html.find_all("div", class_="box section-holder")

    for sec in section:
        if not sec.find("table", class_="zebra"):
            continue
        else:
            sibling = sec.find_next_sibling("div")
            title_parent = sec.find("a", class_="title")
            title_text = title_parent.get_text(strip=True)
            if not sibling or not sibling.select_one("div.section-original"):
                continue
            guide_div = sibling.select_one("div.guide")
            achievements.append(
                Achv(
                    id=len(achievements) + 1,
                    title=title_text,
                    tag=[
                        tag.get_text(strip=True).upper()
                        for tag in sibling.select("div#tags span.tag")
                    ],
                    description=title_parent.find_next_sibling(
                        "br"
                    ).next_sibling.strip(),
                    guide=(
                        " ".join(
                            guide_div.get_text(separator=" ", strip=True)
                            .replace("\u200b", "")
                            .split()
                        )
                        if guide_div
                        else ""
                    ),
                    unlocked=False,
                )
            )

    return achievements

def build_game_from_html(html: BeautifulSoup, url: str) -> Game:
    section = html.find("div", class_="title-author")
    h1 = section.find("h3")
    game_title = h1.get_text(strip=True).removesuffix("Trophy Guide").strip()
    game_url = url
    game_achievements = get_achv_from_html(html)
    new_game = Game(title=game_title,
                    url = game_url,
                    achievements= game_achievements)

    return new_game

if __name__ == "__main__":
    html = asyncio.run(get_html_from_url(url))
    soup = get_html_from_response(html)
    game = build_game_from_html(soup,url)
    save_game(game)
