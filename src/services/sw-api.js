const BASE_URL = 'https://swapi.dev/api/starships/';

export async function getAllStarships() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`SWAPI responded with ${res.status}`);
  return res.json();
}

export async function getStarshipsByUrl(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`SWAPI responded with ${res.status}`);
  return res.json();
}



