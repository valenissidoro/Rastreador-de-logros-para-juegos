from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .controller import game_controller

app = FastAPI()

# 1. Definir qué orígenes (frontends) tienen permiso para hacer peticiones
origins = [
    "http://localhost:5173",
]

# 2. Agregar el middleware de CORS a la aplicación
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Solo acepta peticiones desde Vite
    allow_credentials=True,
    allow_methods=["*"],  # Permite GET, POST, PATCH, DELETE, etc.
    allow_headers=["*"],  # Permite enviar headers como Content-Type: application/json
)

# 3. Registrar las rutas definidas en routers/games.py
app.include_router(game_controller.router)
