const { updateAlertForAfter } = require("./updateAndAlerts");
const {
  fantasyGamePointSystem,
} = require("../routes/fantasyGameApis/pointSystem/fantasyGame.pointSystem");

module.exports = {
  updateLeaderboard: async (
    match_fixture_id,
    contest_id,
    matchId,
    userCancelAlertAfter
  ) => {
    fantasyGamePointSystem(
      match_fixture_id,
      contest_id,
      async (err, result) => {
        if (err) {
          console.log(err, "failed to update the points....");
          return;
        }
        console.log(result, "result...");
        if (result?.status == 1) {
          await updateAlertForAfter(
            matchId,
            "Match Finished",
            userCancelAlertAfter,
            true
          );
        }
      }
    );
  },
};
