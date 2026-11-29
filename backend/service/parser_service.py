from bs4 import BeautifulSoup
from backend.models.achv_model import Achv
from backend.models.game_model import Game
from backend.service.loader_service import get_html_from_url
import asyncio

url = "https://psnprofiles.com/guide/25956-i-am-cat-trophy-guide"

def get_html_from_response(response):
    html = BeautifulSoup(response, "html.parser")
    return html


def get_achv_from_html(html):
    achievements = []
    section = html.find_all("div", class_="box section-holder")

    for id, sec in enumerate(section, start=1):
        if not sec.find("table", class_="zebra"):
            continue
        else:
            sibling = sec.find_next_sibling("div")
            title_parent = sec.find("a", class_="title")
            title_text = title_parent.get_text(strip=True)
            guide_div = sibling.select_one("div.guide")
            achievements.append(
                Achv(
                    id=id,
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
    game_title = section.get_text(strip=True)
    game_url = url
    game_achievements = get_achv_from_html(html)

if __name__ == "__main__":
    html = asyncio.run(get_html_from_url(url))
    soup = get_html_from_response(html)
    achvs = get_achv_from_html(soup)
    print("TITLE:", soup.title.get_text(strip=True) if soup.title else "SIN TITLE")
    print("SECTIONS:", len(soup.find_all("div", class_="box section-holder")))

    print(f"Total encontrados: {len(achvs)}")
    for a in achvs[:3]:
        print(a)
