const cron = require("node-cron");
const moment = require("moment-timezone");
const pool = require("../database");
const {
  updateAlertForLive,
  updateAlertForAfter,
  updateAlertForBefore,
} = require("./updateAndAlerts");
const { updateLeaderboard } = require("./updateLeaderboard");
const { default: axios } = require("axios");
const transformFixture = require("../helper/transformResponse");

module.exports = {
  Scheduler: () => {
    cron.schedule("* * * * *", async () => {
      const batchSize = 10; // Define how many rows to process in each batch
      let offset = 0;  
      let hasMoreData = true;  
      try {
        while (hasMoreData) {

          console.log({ batchSize, offset }, "batchSize-offset...");

          // Matches whose date time is less than today date ...
          const matchQuery = new Promise((resolve, reject) => {
            const query = `SELECT * FROM user_teams WHERE pointsUpdated=0 LIMIT ${batchSize} OFFSET ${offset}`;
            pool.query(query, (err, result) => {
              if (err) {
                const error = new Error(`Something went wrong! ${err}`);
                error.code = 400;
                reject(error);
              } else {
                resolve(result);
              }
            });
          });

          try {
            const matches = await matchQuery;

            if (matches.length === 0) {
              hasMoreData = false; // No more data to process, exit the loop
              break;
            }

            // Check if the match is live or finished
            const currentTime = moment();
            matches.forEach(async (match) => {
              const matchTime = moment(match.match_date_time);
              const matchEndTime = matchTime.clone().add(120, "minutes");
              const matchPreTime = matchTime.clone().subtract(6, "hours");

              const match_fixture_id = match?.match_fixture_id;

              const options = {
                method: "GET",
                url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
                params: { id: match_fixture_id },
                headers: {
                  "X-RapidAPI-Key": process.env.RAPID_API_KEY,
                  "X-RapidAPI-Host": process.env.RAPID_API_HOST,
                },
              };

              try {
                const response = await axios.request(options);
                const modifiedResponse =
                  response?.data?.response?.map(transformFixture);

                let match_status = modifiedResponse?.[0]?.matchStatus;

                // Match Status = Match Finished | Not Started
                // Live Match Check = modifiedResponse?.[0]?.matchTime != null && modifiedResponse?.[0]?.matchStatus != "Match Finished"

                // if the match is finished than update the user teams points if not updated
                if (match_status == "Match Finished") {
                  // update leaderboard
                  if (!match?.pointsUpdated) {
                    console.log("UPDATING THE POINTS AFTER MATCH IS FINISHED!");

                    await updateLeaderboard(
                      match?.match_fixture_id,
                      match?.contest_id,
                      match?.id,
                      match?.userCancelAlertAfter
                    );
                    console.log("POINTS UPDATED AFTER MATCH IS FINISHED!");
                  } else {
                    console.log(
                      "SEND ALERT OF AFTER MATCH FINISHED ONLY WHEN THE alertAfterMatch IN DB IS 0 AND userCancelAlertAfter ALSO 0"
                    );
                    if (
                      match?.alertAfterMatch == 0 &&
                      match?.userCancelAlertAfter == 0
                    ) {
                      console.log("Match finished alert!");

                      await updateAlertForAfter(
                        match?.id,
                        "Match Finished",
                        match?.userCancelAlertAfter,
                        false
                      );
                    }
                  }
                } else if (match_status == "Not Started") {
                  if (currentTime.isBetween(matchPreTime, matchTime)) {
                    console.log("Match Going to start soon alert!");

                    await updateAlertForBefore(
                      match?.id,
                      "Match Not Started",
                      match?.userCancelAlertBefore
                    );
                  }
                } else if (
                  modifiedResponse?.[0]?.matchTime != null &&
                  match_status != "Match Finished"
                ) {
                  console.log("----match is live----");

                  if (
                    match.alertLiveMatch == 0 &&
                    match.userCancelAlertLive == 0
                  ) {
                    console.log("---- send the live match alert ----");
                    await updateAlertForLive(
                      match?.id,
                      "Match Started",
                      match?.userCancelAlertLive
                    );
                  }

                  console.log(
                    "---- Update the points of user teams in live match ----"
                  );

                  await updateLeaderboard(
                    match?.match_fixture_id,
                    match?.contest_id,
                    match?.id,
                    match?.userCancelAlertAfter
                  );

                  console.log("Points Updated in Live Match!");
                }
              } catch (error) {
                console.log(
                  error,
                  "------ error in getting the match details through match id -------"
                );
              }
            });

            // Increment offset for the next batch
            offset += batchSize;
          } catch (error) {
            console.log(error, "error");
            // throw error;
          }
        }
      } catch (error) {
        console.log(error, "Error in while loop----");
      }
    });
  },
};