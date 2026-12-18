from patchright.async_api import async_playwright
from ..models.game_model import GameLibrary, Game
from ..repository.game_repository import load_library, get_game_by_url, save_game, delete_game


async def get_html_from_url(url: str) -> str:
    browser = None
    async with async_playwright() as p:
        try:
            browser = await p.chromium.launch_persistent_context(
                user_data_dir="backend/repository/chrome_profile",
                channel="chrome",
                headless=False,
            )
            page = browser.pages[0] if browser.pages else await browser.new_page()
            await page.goto(url, wait_until="domcontentloaded")
            await page.wait_for_selector("div.box.section-holder", timeout=60000)
            html = await page.content()
        finally:
            if browser:
                await browser.close()

    return html

def get_all_games()->GameLibrary:
    return load_library()

def get_game_with_url(url:str):
    return get_game_by_url(url)

def save_game_service(game:Game):
    return save_game(game)

def delete_game_by_url(url:str):
    return delete_game(url)