const pool = require("../../database");

module.exports = {
  updateUserTeamSubService: async (
    teamJSONString,
    total_points,
    match_fixture_id,
    userId,
    contest_id,
    operator,
    callback
  ) => {
    pool.query(
      process.env.UPDATE_USER_TEAM_BY_USER_ID_AND_CONTEST_ID,
      [
        teamJSONString,
        total_points,
        match_fixture_id,
        userId,
        contest_id,
        operator,
      ],
      (updateErr, updateResult) => {
        if (updateErr) {
          callback(updateErr);
          return;
        }
        callback("", {
          status: 0,
          message: "Team updated successfully!",
        });
      }
    );
  },
  createUserTeamSubService: async (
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
    callback
  ) => { 

    pool.query(
      process.env.INSERT_INTO_USER_TEAMS,
      [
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
      ],
      (insertErr, insertResult) => {
        if (insertErr) {
          callback(insertErr);
          return;
        }

        pool.query(
          process.env.UPDATE_MATCH_CONTESTS,[contest_id],
          (err, result) => {
            if (err) {
              callback(err);
            } else {
              callback("", {
                status: 1,
                message: "Team created successfully!",
              });
            }
          }
        );
      }
    );
  },
  createMatchContestAuto: async (
    match_fixture_id,
    operator,
    callback
  ) => {
    pool.query(process.env.CREATE_MATCH_CONTEST_AUTO_QUERY,[match_fixture_id,operator], (err, insertResult) => {
      if (err) {
        callback(err);
        return;
      }
      // Now fetch the inserted data and send it as a response
      pool.query(process.env.FIND_MATCH_CONTESTS,[match_fixture_id,operator], (err, result_after_insert) => {
        if (err) {
          callback(err);
          return;
        }
        callback("", { result: result_after_insert });
      });
    });
  },
  userCreateMatchContest: async (
    match_fixture_id,
    user_id,
    entry_fees,
    limit,
    user_name,
    operator,
    callback
  ) => {
    pool.query(process.env.CREATE_MATCH_CONTEST_USER_QUERY,[match_fixture_id,limit * entry_fees,limit,entry_fees,user_id,user_name,operator], (err, insertResult) => {
      if (err) {
        callback(err);
        return;
      }
      // Now fetch the inserted data and send it as a response
      pool.query(process.env.FIND_USER_CREATED_CONTEST,[match_fixture_id,user_id,operator], (err, result_after_insert) => {
        if (err) {
          callback(err);
          return;
        }
        callback("", { result: result_after_insert });
      });
    });
  },
};
