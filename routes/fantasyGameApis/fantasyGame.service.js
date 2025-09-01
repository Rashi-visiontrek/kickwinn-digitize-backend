const transformFixture = require("../../helper/transformResponse");
const axios = require("axios");
const pool = require("../../database");
const {
  updateUserTeamSubService,
  createUserTeamSubService,
  createMatchContestAuto,
  userCreateMatchContest,
} = require("./fantasyGame.subService");
const {
  fantasyGamePointSystem,
  fantasyPlayerPoints,
} = require("./pointSystem/fantasyGame.pointSystem");

module.exports = {
  getTeamPlayersService: async (homeTeamId, awayTeamId, callback) => {
    const options1 = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/players/squads",
      params: {
        team: homeTeamId,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    const options2 = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/players/squads",
      params: {
        team: awayTeamId,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    let homeTeamPlayers = [];
    let awayTeamPlayers = [];
    try {
      const response = await axios.request(options1);
      homeTeamPlayers = response.data.response;
      try {
        const response = await axios.request(options2);
        awayTeamPlayers = response.data.response;
      } catch (error) {
        callback(error);
      }
    } catch (error) {
      callback(error);
    }

    const transformedData = [];

    homeTeamPlayers.forEach((teamData) => {
      const { team, players } = teamData;
      const attackers = [];
      const defenders = [];
      const goalkeepers = [];
      const midfielders = [];

      players.forEach((player) => {
        switch (player.position) {
          case "Goalkeeper":
            goalkeepers.push(player);
            break;
          case "Defender":
            defenders.push(player);
            break;
          case "Midfielder":
            midfielders.push(player);
            break;
          case "Attacker":
            attackers.push(player);
            break;
          default:
            break;
        }
      });

      transformedData.push({
        teamName: team.name,
        attackers,
        defenders,
        midfielders,
        goalkeepers,
      });
    });

    awayTeamPlayers.forEach((teamData) => {
      const { team, players } = teamData;
      const attackers = [];
      const defenders = [];
      const goalkeepers = [];
      const midfielders = [];

      players.forEach((player) => {
        switch (player.position) {
          case "Goalkeeper":
            goalkeepers.push(player);
            break;
          case "Defender":
            defenders.push(player);
            break;
          case "Midfielder":
            midfielders.push(player);
            break;
          case "Attacker":
            attackers.push(player);
            break;
          default:
            // Handle any other positions
            break;
        }
      });

      transformedData.push({
        teamName: team.name,
        attackers,
        defenders,
        midfielders,
        goalkeepers,
      });
    });

    callback("", { teamData: transformedData });
  },

  createUserTeamService: async (
    userId,
    userNumber,
    match_fixture_id,
    teamJSONString,
    home_team_name,
    away_team_name,
    home_team_logo,
    away_team_logo,
    home_team_id,
    away_team_id,
    match_date_time,
    total_points,
    contest_id,
    operator,
    callback
  ) => {
    const matchDateTime = new Date(match_date_time).toISOString();

    pool.query(
      process.env.FIND_USER_TEAM_BY_USER_ID_AND_CONTEST_ID,
      [userId, contest_id],
      (selectErr, selectResult) => {
        if (selectErr) {
          callback(selectErr);
          return;
        }

        if (selectResult.length > 0) {
          updateUserTeamSubService(
            teamJSONString,
            total_points,
            match_fixture_id,
            userId,
            contest_id,
            operator,
            (err, result) => {
              if (err) {
                callback(err);
                return;
              }
              callback("", result);
            }
          );
        } else {
          createUserTeamSubService(
            match_fixture_id,
            userId,
            userNumber,
            teamJSONString,
            home_team_name,
            away_team_name,
            home_team_logo,
            away_team_logo,
            home_team_id,
            away_team_id,
            matchDateTime,
            total_points,
            contest_id,
            operator,
            (err, result) => {
              if (err) {
                callback(err);
                return;
              }
              callback("", result);
            }
          );
        }
      }
    );
  },

  getUserMatchesService: async (userId, callback) => {
    pool.query(process.env.FIND_USER_TEAMS, [userId], async (err, result) => {
      if (err) {
        callback(err);
        return;
      }

      let matchFixtures = [];
      let contestId = [];

      result?.forEach((data) => {
        matchFixtures.push(data?.match_fixture_id);
        contestId.push(data?.contest_id);
      });

      try {
        const matchDetailsPromises = matchFixtures.map((matchId) => {
          const options = {
            method: "GET",
            url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
            params: {
              ids: matchId,
            },
            headers: {
              "X-RapidAPI-Key": process.env.RAPID_API_KEY,
              "X-RapidAPI-Host": process.env.RAPID_API_HOST,
            },
          };

          return axios.request(options);
        });

        const contestDetailsPromises = contestId.map((ci) => {
          return new Promise((resolve, reject) => {
            pool.query(
              `SELECT * FROM matchContests WHERE id=${ci}`,
              (err, contestResult) => {
                if (err) {
                  reject(err);
                } else {
                  resolve(contestResult);
                }
              }
            );
          });
        });

        const [matchResponses, contestDetailsArrays] = await Promise.all([
          Promise.all(matchDetailsPromises),
          Promise.all(contestDetailsPromises),
        ]);

        const combinedData = matchResponses.map((response, index) => {
          const modifiedResponse = transformFixture(
            response?.data?.response[0]
          );
          const contestDetail = contestDetailsArrays[index][0]; // Assuming contestId is associated with each match response

          return {
            ...modifiedResponse,
            contestDetail,
          };
        });

        callback("", {
          message: combinedData,
        });
      } catch (error) {
        callback(error);
      }
    });
  },

  getUserTeamService: async (userId, contest_id, callback) => {
    pool.query(
      process.env.FIND_USER_TEAM_BY_USER_ID_AND_CONTEST_ID,
      [userId, contest_id],
      (err, result) => {
        if (err) {
          callback(err);
        }
        if (result?.length > 0) {
          console.log(result, "r");
          callback("", { status: 1, result: result });
        } else {
          callback("", { status: 0, result: result });
        }
      }
    );
  },

  getMatchLeaderboardService: async (
    match_fixture_id,
    contest_id,
    callback
  ) => {
    pool.query(
      process.env.MATCH_CONTEST_LEADERBOARD_QUERY,
      [match_fixture_id, contest_id],
      (err, result) => {
        if (err) {
          callback(err);
        }
        callback("", { result: result });
      }
    );
  },

  getMatchPlayersStatisticsService: async (match_fixture_id, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures/players",
      params: { fixture: match_fixture_id },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      callback("", { response: response?.data?.response });
    } catch (error) {
      callback(error);
    }
  },

  userRewardsService: async (userId, callback) => {
    pool.query(
      process.env.FIND_USER_TEAM_AFTER_MATCH_FINISHED,
      [userId],
      async (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        if (result.length > 0) {
          let data = [];
          try {
            for (let row of result) {
              const result2 = await new Promise((resolve, reject) => {
                pool.query(
                  process.env
                    .FIND_USER_RANK_BY_USER_NUMBER_AND_CONTEST_ID_QUERY,
                  [row?.contest_id, row?.user_number],
                  (err, result2) => {
                    if (err) {
                      reject(err);
                    } else {
                      resolve(result2);
                    }
                  }
                );
              });

              if (result2.length > 0) {
                data.push(result2[0]);
              }
            }
            callback("", data);
          } catch (error) {
            callback(error);
          }
        } else {
          callback("", result);
        }
      }
    );
  },

  matchContestsService: async (match_fixture_id, operator, callback) => {
    pool.query(
      process.env.FIND_MATCH_CONTESTS,
      [match_fixture_id, operator],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }

        if (result.length <= 0) {
          // Insert into the table if no records found
          createMatchContestAuto(match_fixture_id, operator, (err, result) => {
            if (err) {
              callback(err);
              return;
            }
            callback("", result);
          });
        } else {
          // Return the existing data
          callback("", { result: result });
        }
      }
    );
  },

  createUserContestsService: async (
    match_fixture_id,
    user_id,
    entry_fees,
    limit,
    user_name,
    operator,
    callback
  ) => {
    pool.query(
      process.env.FIND_USER_CREATED_CONTEST,
      [match_fixture_id, user_id, operator],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }

        if (result.length <= 0) {
          // Insert into the table if no records found
          userCreateMatchContest(
            match_fixture_id,
            user_id,
            entry_fees,
            limit,
            user_name,
            operator,
            (err, result) => {
              if (err) {
                callback(err);
                return;
              }
              callback("", result);
            }
          );
        } else {
          callback("", {
            status: 0,
            message: "You cannot create more than 1 contest of a match!",
          });
        }
      }
    );
  },
  matchContestByIdService: async (contestId, callback) => {
    try {
      pool.query(
        process.env.FIND_MATCH_CONTEST_BY_ID,
        [contestId],
        (err, result) => {
          if (err) {
            callback(err);
            return;
          }
          if (result?.length > 0) {
            callback("", { result: result[0] });
          } else {
            callback("", { status: 0, message: "No Contests Found!" });
          }
        }
      );
    } catch (error) {
      callback(error);
    }
  },
  getUserJoinedContestsService: async (match_fixture_id, user_id, callback) => {
    try {
      pool.query(
        process.env.FIND_USER_JOINED_MATCH_CONTESTS_QUERY,
        [match_fixture_id, user_id],
        (err, result) => {
          if (err) {
            callback(err);
            return;
          }
          callback("", { result: result });
        }
      );
    } catch (error) {
      callback(error);
    }
  },
  checkOtherPlayerTeamsService: async (user_id, contest_id, callback) => {
    try {
      pool.query(
        process.env.FIND_USER_TEAM_BY_USER_ID_AND_CONTEST_ID,
        [user_id, contest_id],
        (err, result) => {
          if (err) {
            callback(err);
            return;
          }
          callback("", result);
        }
      );
    } catch (error) {
      callback(error);
    }
  },
  checkPlayerPointsService: async (match_fixture_id, player_id, callback) => {
    fantasyPlayerPoints(match_fixture_id, player_id, (err, result) => {
      if (err) {
        callback(err);
        return;
      }
      callback("", result);
    });
  },
  userNotificationsService: async (user_id, callback) => {
    pool.query(
      process.env.USER_NOTIFICATION_QUERY,
      [user_id],
      async (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        if (result.length > 0) {
          let data = [];
          try {
            for (let row of result) {
              const result2 = await new Promise((resolve, reject) => {
                pool.query(
                  process.env
                    .FIND_USER_RANK_BY_USER_NUMBER_AND_CONTEST_ID_QUERY,
                  [row?.contest_id, row?.user_number],
                  (err, result2) => {
                    if (err) {
                      reject(err);
                    } else {
                      resolve(result2);
                    }
                  }
                );
              });

              if (result2.length > 0) {
                data.push(result2[0]);
              }
            }
            callback("", data);
          } catch (error) {
            callback(error);
          }
        } else {
          callback("", result);
        }
      }
    );
  },
  userNotificationsCheckService: async (user_id, callback) => {
    pool.query(
      process.env.USER_NOTIFICATION_COUNT_QUERY,
      [user_id],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        callback("", result);
      }
    );
  },
  userNotificationsDeleteService: async (
    user_id,
    contest_id,
    alert,
    callback
  ) => {
    let query = "";
    if (alert.alertAfterMatch == 1) {
      // query = `Update user_teams SET userCancelAlertAfter=1,alertAfterMatch=0 WHERE user_id='${user_id}' AND contest_id='${contest_id}'`;
      query = process.env.USER_CANCEL_ALERT_AFTER_QUERY;
    } else if (alert.alertLiveMatch == 1) {
      query = process.env.USER_CANCEL_ALERT_LIVE_QUERY;
      // query = `Update user_teams SET userCancelAlertLive=1,alertLiveMatch=0 WHERE user_id='${user_id}' AND contest_id='${contest_id}'`;
    } else {
      query = process.env.USER_CANCEL_ALERT_BEFORE_QUERY;
      // query = `Update user_teams SET userCancelAlertBefore=1,alertBeforeMatch=0 WHERE user_id='${user_id}' AND contest_id='${contest_id}'`;
    }
    pool.query(query, [user_id, contest_id], (err, result) => {
      if (err) {
        callback(err);
        return;
      }
      callback("", "Notification Deleted Successfully!");
    });
  },

  getWeeklyLeaderboardThisWeekService: async (operator, callback) => {
    pool.query(
      `
          WITH weekly_dates_data AS (
    SELECT *
    FROM weekly_dates
    WHERE id = 1
),
user_operator_data AS (
    SELECT 
        u.id AS user_id, 
        u.operator
    FROM 
        users u
    WHERE 
        u.operator = ?
),
weekly_totals AS (
    SELECT 
        ut.user_id, 
        SUM(ut.total_points) AS total_points_sum
    FROM 
        user_teams ut
    JOIN 
        weekly_dates_data wd ON ut.date_time >= wd.start_date AND ut.date_time < wd.end_date
    JOIN 
        user_operator_data uo ON ut.user_id = uo.user_id
    GROUP BY 
        ut.user_id
),
ranked_totals AS (
    SELECT 
        wt.user_id, 
        wt.total_points_sum,
        ROW_NUMBER() OVER (ORDER BY wt.total_points_sum DESC) AS user_rank
    FROM 
        weekly_totals wt
)
SELECT 
    rt.*, 
    u.user_name,
    u.operator
FROM 
    ranked_totals rt
JOIN 
    users u ON rt.user_id = u.id
ORDER BY 
    rt.user_rank;
      `,
      [operator],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        pool.query(
          `SELECT * FROM weekly_dates WHERE id=?`,
          [1],
          (err2, result2) => {
            if (err2) {
              callback(err2);
              return;
            }
            callback("", { leaderboard: result, dates: result2 });
          }
        );
      }
    );
  },
  getWeeklyLeaderboardPreviousWeekService: async (operator, callback) => {
    pool.query(
      `
    WITH weekly_dates_data AS (
    SELECT *
    FROM weekly_dates
    WHERE id = 2
),
user_operator_data AS (
    SELECT 
        u.id AS user_id, 
        u.operator
    FROM 
        users u
    WHERE 
        u.operator = ?
),
weekly_totals AS (
    SELECT 
        ut.user_id, 
        SUM(ut.total_points) AS total_points_sum
    FROM 
        user_teams ut
    JOIN 
        weekly_dates_data wd ON ut.date_time >= wd.start_date AND ut.date_time < wd.end_date
    JOIN 
        user_operator_data uo ON ut.user_id = uo.user_id
    GROUP BY 
        ut.user_id
),
ranked_totals AS (
    SELECT 
        wt.user_id, 
        wt.total_points_sum,
        ROW_NUMBER() OVER (ORDER BY wt.total_points_sum DESC) AS user_rank
    FROM 
        weekly_totals wt
)
SELECT 
    rt.*, 
    u.user_name,
    u.operator
FROM 
    ranked_totals rt
JOIN 
    users u ON rt.user_id = u.id
ORDER BY 
    rt.user_rank;

  `,
      [operator],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        pool.query(
          `SELECT * FROM weekly_dates WHERE id=?`,
          [2],
          (err2, result2) => {
            if (err2) {
              callback(err2);
              return;
            }
            callback("", { leaderboard: result, dates: result2 });
          }
        );
      }
    );
  },
  getMonthlyLeaderboardService: async (operator, month, year, callback) => {
    pool.query(
      `WITH monthly_totals AS (
    SELECT 
        ut.user_id, 
        SUM(ut.total_points) AS total_points_sum
    FROM 
        user_teams ut
    JOIN 
        users u ON ut.user_id = u.id
    WHERE 
        EXTRACT(MONTH FROM ut.date_time) = ?
        AND EXTRACT(YEAR FROM ut.date_time) = ?
        AND u.operator = ?
        AND ut.operator = ?
    GROUP BY 
        ut.user_id
),
ranked_totals AS (
    SELECT 
        mt.user_id, 
        mt.total_points_sum,
        ROW_NUMBER() OVER (ORDER BY mt.total_points_sum DESC) AS user_rank
    FROM 
        monthly_totals mt
)
SELECT 
    rt.*, 
    u.user_name,
    u.operator
FROM 
    ranked_totals rt
JOIN 
    users u ON rt.user_id = u.id
ORDER BY 
    rt.user_rank;`,
      [month, year, operator, operator],
      (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        callback("", result);
      }
    );
  },
  getUserTeamService: async (user_id, match_fixture_id, callback) => {
    try {
      pool.query(
        process.env.getUserTeam,
        [user_id, match_fixture_id],
        (err, result) => {
          if (err) {
            callback(err);
            return;
          }
          callback("", result);
        }
      );
    } catch (error) {
      callback(error);
    }
  },
};

