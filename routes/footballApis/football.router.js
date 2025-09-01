const express = require("express");
const {
  weeklyMatches,
  liveMatches,
  currentMatches,
  recentMatches,
  allMatches,
  matchPrediction,
  teamLineups,
  matchesByDate,
  teamStatistics,
  playerStatistics,
  teamStandings,
  playerTopScores,
  playerTopAssists,
  match,
  liveMatchesAll,
  testMatchesByDate,
  login,
  logout,
  signup,
  getUserTeam,
  getUserPoints,
  getTopPlayers,
  recentMatchesEPL,
  EPLliveMatches,
  EPLweeklyMatches
} = require("./football.controller");
const router = express.Router();


router.get("/top-players", getTopPlayers);
router.route("/weekly-matches").post(weeklyMatches);
router.route("/epl-weekly-matches").post(EPLweeklyMatches);
router.route("/live-matches").post(liveMatches);
router.route("/epl-live-matches").post(EPLliveMatches);
router.route("/current-matches").post(currentMatches);
router.route("/recent-matches").post(recentMatches);
router.route("/epl-recent-matches").post(recentMatchesEPL);
router.route("/all/matches").post(allMatches);

router.route("/match-prediction/:id").get(matchPrediction);
router.route("/team-lineups/:fixtureId/:teamId").get(teamLineups);
router.route("/matches-date/:date").post(matchesByDate);
router.route("/team-statistics/:fixtureId/:homeTeamId/:awayTeamId").get(teamStatistics);
router.route("/player-statistics/:id").get(playerStatistics);
router.route("/standings").get(teamStandings);
router.route("/player-top-scores").get(playerTopScores);
router.route("/player-top-assists").get(playerTopAssists);


router.route("/match/:id").get(match);
router.route("/live-matches-all").get(liveMatchesAll);
router.route("/get-matches-by-date-test").get(testMatchesByDate);

router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/signup").post(signup);
router.route("/get-user-team").post(getUserTeam);
router.route("/user-totalpoints").post(getUserPoints);


module.exports = router;
