from patchright.async_api import async_playwright
import asyncio

async def get_html_from_url(url):
    async with async_playwright() as p:
        try:
            browser = await p.chromium.launch_persistent_context(
                user_data_dir="backend/repository/chrome_profile",
                channel="chrome",
                headless=False,
            )
            page = await browser.new_page()
            await page.goto(url, wait_until="domcontentloaded")
            try:
             await page.wait_for_selector("div.box.section-holder", timeout=10000)
            except:
               await page.title()
               await page.screenshot(path="debuf_cf.png")
            html = await page.content()
        finally:
            await browser.close()
    return html 
