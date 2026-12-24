from pathlib import Path
import json
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import RedirectResponse

app = FastAPI(title="Twiggy Genie")

DATA = Path(__file__).parent / "data"

restaurants = json.loads(
    (DATA / "restaurants.json").read_text(encoding="utf-8")
)

dishes = json.loads(
    (DATA / "dishes.json").read_text(encoding="utf-8")
)

by_id = {r["id"]: r for r in restaurants}


@app.get("/")
def home():
    return RedirectResponse(url="/frontend/")


@app.get("/api/restaurants")
def search_restaurants(
    city: str | None = None,
    cuisine: str | None = None,
    min_rating: float = 0,
    open_only: bool = True
):
    return [
        r for r in restaurants
        if (not city or r["city"].casefold() == city.casefold())
        and (not cuisine or r["cuisine"].casefold() == cuisine.casefold())
        and r["rating"] >= min_rating
        and (not open_only or r["is_open"])
    ]


@app.get("/api/restaurants/{restaurant_id}/menu")
def get_menu(restaurant_id: str):
    if restaurant_id not in by_id:
        raise HTTPException(
            status_code=404,
            detail="Restaurant not found"
        )

    return {
        "restaurant": by_id[restaurant_id],
        "dishes": [
            d for d in dishes
            if d["restaurant_id"] == restaurant_id
        ]
    }


app.mount(
    "/frontend",
    StaticFiles(
        directory=Path(__file__).parent / "frontend",
        html=True
    ),
    name="frontend"
)