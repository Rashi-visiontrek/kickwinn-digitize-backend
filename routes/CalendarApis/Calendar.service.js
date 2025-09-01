//updated 
const pool = require("../../database");
const axios = require("axios");
const moment = require("moment");

// ✅ transform API fixtures to compact format
function transformFixtures(apiResponse) {
  const now = moment();

  return apiResponse.response
    .map((item) => {
      const startDateTime = moment(item.fixture.date); // parse ISO

      return {
        fixture_id: item.fixture.id,
        start_date: startDateTime.format("YYYY-MM-DD HH:mm:ss"),
        end_date: startDateTime.format("YYYY-MM-DD HH:mm:ss"),
        time: startDateTime.format("HH:mm:ss"),
        league_id: item.league.id,
        home_team: item.teams.home.name,
        away_team: item.teams.away.name,
        venue: item.fixture.venue?.name || null,
      };
    })
    .filter((match) => moment(match.end_date).isAfter(now)); // ✅ future fixtures only
}

// ✅ insert fixtures into MySQL
async function insertFixtures(fixtures) {
  for (const item of fixtures) {
    // const sql = `
    //   INSERT INTO tbl_calendar
    //     (fixture_id, start_date, end_date, time, league_id, home_team, away_team, venue, created_at)
    //   VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
    //   ON DUPLICATE KEY UPDATE
    //     start_date=VALUES(start_date),
    //     end_date=VALUES(end_date),
    //     time=VALUES(time),
    //     home_team=VALUES(home_team),
    //     away_team=VALUES(away_team),
    //     venue=VALUES(venue)
    // `;

    const sql = process.env.SQL_INSERT_FIXTURES

    await pool.promise().query(sql, [
      item.fixture_id,
      item.start_date,
      item.end_date,
      item.time,
      item.league_id,
      item.home_team,
      item.away_team,
      item.venue,
    ]);
  }
  return { success: true, count: fixtures.length };
}

// ✅ fetch from RapidAPI + transform + insert
async function fetchAndSaveFixtures() {
  const options = {
    method: "GET",
    url: "https://api-football-v1.p.rapidapi.com/v3/fixtures?league=39&season=2025&status=NS",
    params: { league: "39", season: "2025", status: "NS" }, // adjust as needed
    headers: {
      "X-RapidAPI-Key": process.env.RAPID_CALENDAR_KEY,
      "X-RapidAPI-Host": "api-football-v1.p.rapidapi.com",
    },
  };

  const { data } = await axios.request(options);

  const transformed = transformFixtures(data);
  const result = await insertFixtures(transformed);

  return { inserted: result.count, fixtures: transformed };
}

//get 
async function getAllFixtures() {
  const [rows] = await pool.promise().query(process.env.SQL_GET_ALL_FIXTURES);

  // Format dates using moment before sending response
  // const formatted = rows.map((item) => ({
  //   fixture_id: item.fixture_id,
  //   start_date: moment(item.start_date).format("YYYY-MM-DD HH:mm:ss"),
  //   end_date: moment(item.end_date).format("YYYY-MM-DD HH:mm:ss"),
  //   time: moment(item.start_date).format("HH:mm:ss"),
  //   league_id: item.league_id,
  //   home_team: item.home_team,
  //   away_team: item.away_team,
  //   venue: item.venue,
  //   created_at: moment(item.created_at).format("YYYY-MM-DD HH:mm:ss"),
  // }));
// const formatted = rows.map((item) => ({
//   fixture_id: item.fixture_id,
//   start_date: moment(item.start_date).format("YYYY-MM-DD HH:mm:ss"),
//   end_date: moment(item.end_date).format("YYYY-MM-DD HH:mm:ss"),
//   time: item.time,   // ✅ use DB value directly
//   league_id: item.league_id,
//   home_team: item.home_team,
//   away_team: item.away_team,
//   venue: item.venue,
//   created_at: moment(item.created_at).format("YYYY-MM-DD HH:mm:ss"),
// }));

const formatted = rows.map((item) => ({
  fixture_id: item.fixture_id,
  start_date: moment(item.start_date).format("YYYY-MM-DD hh:mm:ss A"), // full datetime in 12h
  end_date: moment(item.end_date).format("YYYY-MM-DD hh:mm:ss A"),
  time: moment(item.time, "HH:mm:ss").format("hh:mm A"), // ✅ convert DB time to 12h
  league_id: item.league_id,
  home_team: item.home_team,
  away_team: item.away_team,
  venue: item.venue,
  created_at: moment(item.created_at).format("YYYY-MM-DD hh:mm:ss A"),
}));

  return formatted;
}

module.exports = {
  transformFixtures,
  insertFixtures,
  fetchAndSaveFixtures,
    getAllFixtures
};
