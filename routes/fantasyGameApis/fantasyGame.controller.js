const {
  getTeamPlayersService,
  createUserTeamService,
  getUserMatchesService,
  getUserTeamService,
  getMatchLeaderboardService,
  getMatchPlayersStatisticsService,
  userRewardsService,
  matchContestsService,
  createUserContestsService,
  matchContestByIdService,
  getUserJoinedContestsService,
  checkOtherPlayerTeamsService,
  checkPlayerPointsService,
  userNotificationsService,
  userNotificationsCheckService,
  userNotificationsDeleteService,
  getWeeklyLeaderboardThisWeekService,
  getWeeklyLeaderboardPreviousWeekService,
  getMonthlyLeaderboardService,
} = require("./fantasyGame.service");

module.exports = {
  getTeamPlayers: (req, res) => {
    const { homeTeamId, awayTeamId } = req.params;
    getTeamPlayersService(homeTeamId, awayTeamId, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  createUserTeam: (req, res) => {
    const {
      userId,
      userNumber,
      match_fixture_id,
      team,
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
    } = req.body;

    const teamJSONString = JSON.stringify(team);

    createUserTeamService(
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
      (err, result) => {
        if (err) {
          res.status(400).json({ message: err });
          return;
        }
        res.status(200).json(result);
      }
    );
  },

  getUserMatches: (req, res) => {
    const { userId } = req.body;
    getUserMatchesService(userId,(err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  getUserTeam: (req, res) => {
    const { userId, contest_id } = req.body;
    getUserTeamService(userId, contest_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  getMatchLeaderboard: (req, res) => {
    const { match_fixture_id, contest_id } = req.body;
    getMatchLeaderboardService(match_fixture_id, contest_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  getMatchPlayersStatistics: (req, res) => {
    const { match_fixture_id } = req.body;
    getMatchPlayersStatisticsService(match_fixture_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  userRewards: (req, res) => {
    const { userId } = req.body;
    userRewardsService(userId, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  matchContests: (req, res) => {
    const { match_fixture_id, operator } = req.body;
    matchContestsService(match_fixture_id, operator, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  createUserContests: (req, res) => {
    const {
      match_fixture_id,
      user_id,
      entry_fees,
      limit,
      user_name,
      operator,
    } = req.body;
    createUserContestsService(
      match_fixture_id,
      user_id,
      entry_fees,
      limit,
      user_name,
      operator,
      (err, result) => {
        if (err) {
          res.status(400).json({ message: err });
          return;
        }
        res.status(200).json(result);
      }
    );
  },
  matchContestById: (req, res) => {
    const { contestId } = req.body;
    matchContestByIdService(contestId, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  getUserJoinedContests: (req, res) => {
    const { match_fixture_id, user_id } = req.body;
    getUserJoinedContestsService(match_fixture_id, user_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  checkOtherPlayerTeams: (req, res) => {
    const { user_id, contest_id } = req.body;
    checkOtherPlayerTeamsService(user_id, contest_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ result });
    });
  },
  checkPlayerPoints: (req, res) => {
    const { match_fixture_id, player_id } = req.body;

    checkPlayerPointsService(match_fixture_id, player_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ result });
    });
  },
  userNotifications: (req, res) => {
    const { user_id } = req.body;

    userNotificationsService(user_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({
        result: result,
      });
    });
  },
  userNotificationsCheck: (req, res) => {
    const { user_id } = req.body;

    userNotificationsCheckService(user_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({
        result: result,
      });
    });
  },
  userNotificationDelete: (req, res) => {
    const { user_id, contest_id, alert } = req.body;

    userNotificationsDeleteService(
      user_id,
      contest_id,
      alert,
      (err, result) => {
        if (err) {
          res.status(400).json({ message: err });
          return;
        }
        res.status(200).json({ result });
      }
    );
  },
  getWeeklyLeaderboardThisWeek: async (req, res) => {
    const { operator } = req.body;
    getWeeklyLeaderboardThisWeekService(operator, (err, result) => {
      if (err) {
        res.status(400).json({ err });
        return;
      }
      res.status(200).json({ result });
    });
  },
  getWeeklyLeaderboardPreviousWeek: async (req, res) => {
    const { operator } = req.body;
    getWeeklyLeaderboardPreviousWeekService(operator, (err, result) => {
      if (err) {
        res.status(400).json({ err });
        return;
      }
      res.status(200).json({ result });
    });
  },
  getMonthlyLeaderboard: async (req, res) => {
    const { operator, month, year } = req.body;

    getMonthlyLeaderboardService(operator, month, year, (err, result) => {
      if (err) {
        res.status(400).json({ err });
        return;
      }
      res.status(200).json({ result });
    });
  },

  getUserTeamController: (req, res) => {
    const { user_id, match_fixture_id } = req.body;
    console.log(user_id,match_fixture_id,"======match details")

    getUserTeamService(user_id, match_fixture_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ result });
    });
  },
};

