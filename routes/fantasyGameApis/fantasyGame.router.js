const express = require("express");
const {
  getTeamPlayers,
  createUserTeam,
  getUserMatches,
  getUserTeam,
  getMatchLeaderboard,
  getMatchPlayersStatistics,
  userRewards,
  matchContests,
  createUserContests,
  matchContestById,
  getUserJoinedContests,
  checkOtherPlayerTeams,
  checkPlayerPoints,
  userNotifications,
  userNotificationsCheck,
  userNotificationDelete,
  getWeeklyLeaderboardThisWeek,
  getWeeklyLeaderboardPreviousWeek,
  getMonthlyLeaderboard,
  getUserTeamController
} = require("./fantasyGame.controller");
const router = express.Router();

router.route("/get-team-players/:homeTeamId/:awayTeamId").get(getTeamPlayers);
router.route("/create-user-team").post(createUserTeam); 
router.route("/get-user-matches").post(getUserMatches);
router.route("/get-user-team").post(getUserTeam);
router.route("/get-match-leaderboard").post(getMatchLeaderboard);
router.route("/get-match-player-statistics").post(getMatchPlayersStatistics);
router.route("/user-rewards").post(userRewards);
router.route("/check-other-player-teams").post(checkOtherPlayerTeams);
router.route("/check-player-points").post(checkPlayerPoints);

// CONTEST ROUTES....

router.route("/match/contests").post(matchContests); //added operator in this
router.route("/create-user-contest").post(createUserContests); // here also
router.route("/get-match-contest").post(matchContestById);
router.route("/user-joined-contests").post(getUserJoinedContests);

// Notification Route

router.route("/user/notifications").post(userNotifications);
router.route('/user/notifications/check').post(userNotificationsCheck);
router.route("/user/notification/delete").post(userNotificationDelete);

// fantasy game weekly leaderboard api's...

router.route("/this-week/leaderboard/fantasy-game").post(getWeeklyLeaderboardThisWeek);
router.route("/previous-week/leaderboard/fantasy-game").post(getWeeklyLeaderboardPreviousWeek);
router.route("/monthly/leaderboard/fantasy-game").post(getMonthlyLeaderboard);

//
router.route("/get-user-teams").post(getUserTeamController);
module.exports = router;
