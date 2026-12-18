// frontend/src/services/gameService.js
const API_URL = 'http://127.0.0.1:8000/games';

export async function getGames() {
  const response = await fetch(`${API_URL}/`);
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return response.json();
}

export async function createGame(url) {
  const response = await fetch(`${API_URL}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return response.json();
}

export async function toggleAchievement(achvId, gameUrl) {
  const response = await fetch(
    `${API_URL}/achievements/${achvId}?url=${encodeURIComponent(gameUrl)}`,
    { method: 'PATCH' }
  );
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return response.json();
}

export async function deleteGame(url) {
  const response = await fetch(`${API_URL}/?url=${encodeURIComponent(url)}`,{
    method: 'DELETE',
  });
  if(!response.ok){
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return response.json()
}