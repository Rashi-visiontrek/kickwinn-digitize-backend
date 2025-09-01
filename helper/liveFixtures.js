require("dotenv").config();

const axios = require("axios");
const {
  teamAbbreviations,
  getTeamAbbreviation,
  formatForDisplay,
} = require("../teamAbbreviation");
const transformFixture = require("./transformResponse");
const { pool } = require("../database");
// const pool=require("./database");

module.exports = {
  getLiveMatchesForToday: async (league, season,timezone,date) => {
console.log(league,"===leagtere====")
    // const today = new Date().toISOString().split("T")[0];
    const today = date;
    // const today = new Date();


    // const today='2023-10-27';

    console.log("LIVE MATCHES ->", today);
    try {
      const response = await axios.get(
        "https://api-football-v1.p.rapidapi.com/v3/fixtures",
        {
          params: {
            league: league,
            season: season,
            date: today,
            timezone:timezone
          },
          headers: {
            "X-RapidAPI-Key": process.env.RAPID_API_KEY,
            "X-RapidAPI-Host": process.env.RAPID_API_HOST,
          },
        }
      );

      // console.log("11");
      // console.log(response.data,"response in live fixtures");

      const modifiedResponse = response.data.response.map(transformFixture);

      // console.log(modifiedResponse,"modifiedResponse");
      
      const desiredStatuses = ["FIRST HALF", "SECOND HALF", "NOT STARTED"];
      console.log('13');

      const liveMatches = modifiedResponse.filter((match) =>
        desiredStatuses.includes(match.matchStatus)
      );

      console.log(liveMatches,"l");
      
      // for (let fixture of liveMatches) {
      //   try {
      //     console.log(fixture,"f");
      //      await insertFixtureIntoDB(fixture);
      //      await insertMessageIntoDB(fixture);
      //   } catch (err) {
      //     console.error("Error inserting into the database: ", err.message);
      //   }
      // }

      if (liveMatches.length === 0) {
        console.log("no live matches");

        // return { error: 2, msg: "There are no live matches currently." };
        return { error: 2, msg: "There are no live matches currently.",data:modifiedResponse };
      } else {
        return { error: 0, msg: "There are live matches" ,data:modifiedResponse,liveMatches:liveMatches};
      }
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return { error: 1, msg: "Failed to fetch data" };
    }
  },
};

// const insertFixtureIntoDB = async (fixture) => {
//   const sql = `
//             INSERT INTO tbl_pl_fixtures (
//                 fixture_id, homeTeam, awayTeam, matchStatus, 
//                 date, time, timeZone, venue, homeGoals, awayGoals, 
//                 halfTime, fullTime, penalty, winner
//             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//             ON DUPLICATE KEY UPDATE
//             homeTeam = VALUES(homeTeam),
//             awayTeam = VALUES(awayTeam),
//             matchStatus = VALUES(matchStatus),
//             date = VALUES(date),
//             time = VALUES(time),
//             timeZone = VALUES(timeZone),
//             venue = VALUES(venue),
//             homeGoals = VALUES(homeGoals),
//             awayGoals = VALUES(awayGoals),
//             halfTime = VALUES(halfTime),
//             fullTime = VALUES(fullTime),
//             penalty = VALUES(penalty),
//             winner = VALUES(winner)
//         `;

//   const values = [
//     fixture.fixture_id,
//     fixture.homeTeam,
//     fixture.awayTeam,
//     fixture.matchStatus,
//     fixture.date,
//     fixture.time,
//     fixture.timeZone,
//     fixture.venue,
//     fixture.homeGoals,
//     fixture.awayGoals,
//     fixture.halfTime,
//     fixture.fullTime,
//     fixture.penalty,
//     fixture.winner,
//   ];

//   pool.query(sql, values, (err, ok) => {
//     if (err) {
//       console.log(err);
//       return false;
//     }
//     return true;
//   });
// };

// const insertMessageIntoDB = async (fixture) => {
//   const sql = `
//             INSERT INTO tbl_messages (
//                 fixture_id, display
//             ) VALUES (?, ?)
//             ON DUPLICATE KEY UPDATE
//             display = VALUES(display)
//         `;

//   const values = [fixture.fixture_id, fixture.display];

//   pool.query(sql, values, (err, ok) => {
//     if (err) {
//       console.log(err, "in message into db");
//       return false;
//     }
//     return true;
//   });
// };
