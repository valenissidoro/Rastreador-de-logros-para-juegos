#!/bin/bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use --silent default

cd ~/Rastreador-de-logros-para-juegos || exit 1

# Limpiar instancias previas si quedaron abiertas
pkill -f "uvicorn backend.main:app" 2>/dev/null
pkill -f "vite.*5173" 2>/dev/null
sleep 1

# 1. Levantar Backend (FastAPI)
source .venv/bin/activate
uvicorn backend.main:app --host 127.0.0.1 --port 8000 &
BACK_PID=$!

# 2. Levantar Frontend (Vite)
cd frontend || exit 1
npm run dev -- --host 127.0.0.1 --port 5173 &
FRONT_PID=$!

# 3. Esperar 3 segundos y abrir el navegador en Windows
sleep 3
cmd.exe /c start http://localhost:5173 2>/dev/null

echo "=================================================="
echo "  Rastreador de Logros corriendo en:"
echo "  http://localhost:5173"
echo "  Cerrá esta ventana para apagar ambos servidores."
echo "=================================================="

trap "kill $BACK_PID $FRONT_PID 2>/dev/null; pkill -f 'uvicorn backend.main:app' 2>/dev/null; pkill -f 'vite.*5173' 2>/dev/null; exit" INT TERM EXIT
wait