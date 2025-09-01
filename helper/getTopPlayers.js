// helper/topPlayers.js
const axios = require("axios");

/**
 * Fetches top‑rated scorers for the given league/season from API‑Football.
 * Returns the plain `response` array straight from the upstream API.
 */
async function getTopPlayers(league, season) {
  const { data } = await axios.get(
    "https://api-football-v1.p.rapidapi.com/v3/players/topscorers",
    {
      params: { league, season },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
      timeout: 10_000,
    }
  );

  return data.response ?? [];
}

module.exports = getTopPlayers;
