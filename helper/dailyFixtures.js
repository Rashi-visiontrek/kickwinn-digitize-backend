require("dotenv").config();

const axios = require("axios");

const transformFixture = require("./transformResponse");
const { pool } = require("../database");

module.exports = {
  getCurrentMatches: async (league, season, date,timezone) => {
    console.log("getting today matches ->", league, season, date);
    // current day matches
    try {
      const response = await axios.get(
        "https://api-football-v1.p.rapidapi.com/v3/fixtures",
        {
          params: {
            league: league,
            season: season,
            date: date,
            timezone:timezone
          },
          headers: {
            "X-RapidAPI-Key": process.env.RAPID_API_KEY,
            "X-RapidAPI-Host": process.env.RAPID_API_HOST,
          },
        }
      );

      const modifiedResponse = response.data.response.map(transformFixture);
      // res.json(modifiedResponse)

      console.log("GOT DAILY MATCHES RESUTL ->", modifiedResponse);

      // for (let fixture of modifiedResponse) {
      //   try {
      //     await insertFixtureIntoDB(fixture);
      //   } catch (err) {
      //     console.error("Error inserting into the database: ", err.message);
      //   }
      // }
      if (modifiedResponse.length === 0) {
        return { matches: "NO matches currently ->", error: null };
      } else {
        return {error: null, matches: modifiedResponse};
      }
    } catch (error) {
      return { error: error.response?.data, matches: "API ERROR GETTING CURRENT DAY MATCHES" };
    }
  },
};

// const insertFixtureIntoDB = async (fixture) => {
//   return new Promise((resolve, reject) => {
//     const sql = `
//           INSERT INTO tbl_pl_fixtures (
//               fixture_id, homeTeam, awayTeam, matchStatus, 
//               date, time, timeZone, venue, homeGoals, awayGoals, 
//               halfTime, fullTime, penalty, winner
//           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//           ON DUPLICATE KEY UPDATE
//           homeTeam = VALUES(homeTeam),
//           awayTeam = VALUES(awayTeam),
//           matchStatus = VALUES(matchStatus),
//           date = VALUES(date),
//           time = VALUES(time),
//           timeZone = VALUES(timeZone),
//           venue = VALUES(venue),
//           homeGoals = VALUES(homeGoals),
//           awayGoals = VALUES(awayGoals),
//           halfTime = VALUES(halfTime),
//           fullTime = VALUES(fullTime),
//           penalty = VALUES(penalty),
//           winner = VALUES(winner),
//       `;

//     const values = [
//       fixture.fixture_id,
//       fixture.homeTeam,
//       fixture.awayTeam,
//       fixture.matchStatus,
//       fixture.date,
//       fixture.time,
//       fixture.timeZone,
//       fixture.venue,
//       fixture.homeGoals,
//       fixture.awayGoals,
//       fixture.halfTime,
//       fixture.fullTime,
//       fixture.penalty,
//       fixture.winner,
//     ];

//     pool.query(sql, values, (err, result) => {
//       if (err) reject(err);
//       resolve(result);
//     });
//   });
// };