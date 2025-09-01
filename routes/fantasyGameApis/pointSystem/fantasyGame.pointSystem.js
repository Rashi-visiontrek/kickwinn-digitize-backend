const { default: axios } = require("axios");
const pool = require("../../../database");

module.exports = {
  fantasyGamePointSystem: async (match_fixture_id, contest_id, callback) => {
    pool.query(
      process.env.FIND_USER_TEAMS_BY_CONTEST_ID,
      [match_fixture_id, contest_id],
      async (err, result) => {
        if (err) {
          callback(err);
          return;
        }
        if (result?.length > 0) {
          try {
            let user_teams = result.map((user) => ({
              user_id: user.user_id,
              team: JSON.parse(user?.team),
            }));

            for (let teamData of user_teams) {
              let convertedTeam = [];
              let totalTeamPoints = 0;
              let playersStatistics = [];

              const options = {
                method: "GET",
                url: "https://api-football-v1.p.rapidapi.com/v3/fixtures/players",
                params: { fixture: match_fixture_id },
                headers: {
                  "X-RapidAPI-Key": process.env.RAPID_API_KEY,
                  "X-RapidAPI-Host": process.env.RAPID_API_HOST,
                },
              };

              const response = await axios.request(options);
              let allPlayersStatistics = response?.data?.response;

              allPlayersStatistics[0]?.players.forEach((data) => {
                let checkPlayer = teamData?.team?.find(
                  (teamData) => teamData?.id == data?.player?.id
                );
                if (checkPlayer) {
                  playersStatistics.push(data);
                }
              });

              allPlayersStatistics[1]?.players.forEach((data) => {
                let checkPlayer = teamData?.team.find(
                  (teamData) => teamData?.id == data?.player?.id
                );
                if (checkPlayer) {
                  playersStatistics.push(data);
                }
              });

              playersStatistics.forEach((data) => {
                // for all players except captain and vice-captain find the data
                // let check = teamData?.team.find(
                //   (teamData) => data?.player?.id == teamData?.id
                // );
                let check = teamData?.team.find(
                  (teamData) =>
                    data?.player?.id == teamData?.id &&
                    !teamData?.captain &&
                    !teamData?.viceCaptain
                );
                let checkCaptain = teamData?.team.find(
                  (teamData) =>
                    data?.player?.id == teamData?.id &&
                    teamData?.captain &&
                    !teamData?.viceCaptain
                );
                let checkViceCaptain = teamData?.team.find(
                  (teamData) =>
                    data?.player?.id == teamData?.id &&
                    !teamData?.captain &&
                    teamData?.viceCaptain
                );
                if (check) {
                  data?.statistics?.forEach((stats) => {
                    // 1st point
                    let minutesPoints =
                      stats?.games?.minutes == null
                        ? 0
                        : parseInt(parseInt(stats?.games?.minutes) / 10);

                    // 2nd point
                    let ratingPoints =
                      stats?.games?.rating == null
                        ? 0
                        : parseInt(stats?.games?.rating);

                    // 3rd point
                    let shotsPoints =
                      parseInt(
                        stats?.shots?.on == null ? 0 : stats?.shots?.on
                      ) * 3;

                    // 4th point
                    let goalPoints =
                      stats?.goals?.total == null
                        ? 0
                        : parseInt(stats?.goals?.total) * 10;

                    // 5th point
                    let goalsConcededPoints =
                      stats?.goals?.conceded == null
                        ? 0
                        : -parseInt(stats?.goals?.conceded) * 10;

                    // 6th point
                    let goalAssistsPoints =
                      stats?.goals?.assists == null
                        ? 0
                        : parseInt(stats?.goals?.assists) * 5;

                    // 7th point
                    let goalSavesPoints =
                      stats?.goals?.saves == null
                        ? 0
                        : parseInt(stats?.goals?.saves) * 10;

                    // 8th point
                    let passesPoints = parseInt(
                      stats?.passes?.accuracy == null
                        ? 0
                        : stats.passes.accuracy
                    );

                    // 9th point
                    let foulsPoints =
                      stats?.fouls?.committed == null
                        ? 0
                        : -parseInt(stats?.fouls?.committed) * 3;

                    // 10th point
                    let yellowCardPoints =
                      stats?.cards?.yellow == null
                        ? 0
                        : -parseInt(stats?.cards?.yellow) * 5;

                    // 11th point
                    let redCardPoints =
                      stats?.cards?.red == null
                        ? 0
                        : -parseInt(stats?.cards?.red) * 10;

                    // 12th point
                    let tackleBlockPoints =
                      stats?.tackles?.blocks == null
                        ? 0
                        : parseInt(stats?.tackles?.blocks) * 3;

                    // 13th point
                    let tackleInterceptionPoints =
                      stats?.tackles?.interceptions == null
                        ? 0
                        : parseInt(stats?.tackles?.interceptions) * 3;

                    // 14th point
                    let duelPoints =
                      stats?.duels?.won == null
                        ? 0
                        : parseInt(stats?.duels?.won) * 2;

                    // 15th point
                    let dribblePoints =
                      stats?.dribbles?.success == null
                        ? 0
                        : stats?.dribbles?.success * 2;

                    let totalPoints =
                      minutesPoints +
                      ratingPoints +
                      shotsPoints +
                      goalPoints +
                      goalsConcededPoints +
                      goalAssistsPoints +
                      goalSavesPoints +
                      passesPoints +
                      foulsPoints +
                      yellowCardPoints +
                      redCardPoints +
                      tackleBlockPoints +
                      tackleInterceptionPoints +
                      duelPoints +
                      dribblePoints;

                    teamData?.team?.forEach((teamData) => {
                      if (teamData.id == data?.player?.id) {
                        convertedTeam.push({
                          ...teamData,
                          point: totalPoints,
                        });
                      }
                    });
                  });
                }

                // for captain find the data

                if (checkCaptain) {
                  data?.statistics?.forEach((stats) => {
                    // 1st Point
                    let minutesPoints =
                      stats?.games?.minutes == null
                        ? 0
                        : parseInt(parseInt(stats?.games?.minutes) / 10);

                    // 2nd Point
                    let ratingPoints =
                      stats?.games?.rating == null
                        ? 0
                        : parseInt(stats?.games?.rating);

                    // 3rd Point
                    let shotsPoints =
                      parseInt(
                        stats?.shots?.on == null ? 0 : stats?.shots?.on
                      ) * 3;

                    // 4th Point
                    let goalPoints =
                      stats?.goals?.total == null
                        ? 0
                        : parseInt(stats?.goals?.total) * 10;

                    // 5th Point
                    let goalsConcededPoints =
                      stats?.goals?.conceded == null
                        ? 0
                        : -parseInt(stats?.goals?.conceded) * 10;

                    // 6th Point
                    let goalAssistsPoints =
                      stats?.goals?.assists == null
                        ? 0
                        : parseInt(stats?.goals?.assists) * 5;

                    // 7th Point
                    let goalSavesPoints =
                      stats?.goals?.saves == null
                        ? 0
                        : parseInt(stats?.goals?.saves) * 10;

                    // 8th Point
                    let passesPoints = parseInt(
                      stats?.passes?.accuracy == null
                        ? 0
                        : stats.passes.accuracy
                    );

                    // 9th Point
                    let foulsPoints =
                      stats?.fouls?.committed == null
                        ? 0
                        : -parseInt(stats?.fouls?.committed) * 3;

                    // 10th Point
                    let yellowCardPoints =
                      stats?.cards?.yellow == null
                        ? 0
                        : -parseInt(stats?.cards?.yellow) * 5;

                    // 11th Point
                    let redCardPoints =
                      stats?.cards?.red == null
                        ? 0
                        : -parseInt(stats?.cards?.red) * 10;

                    // 12th point
                    let tackleBlockPoints =
                      stats?.tackles?.blocks == null
                        ? 0
                        : parseInt(stats?.tackles?.blocks) * 3;

                    // 13th point
                    let tackleInterceptionPoints =
                      stats?.tackles?.interceptions == null
                        ? 0
                        : parseInt(stats?.tackles?.interceptions) * 3;

                    // 14th point
                    let duelPoints =
                      stats?.duels?.won == null
                        ? 0
                        : parseInt(stats?.duels?.won) * 2;

                    // 15th point
                    let dribblePoints =
                      stats?.dribbles?.success == null
                        ? 0
                        : stats?.dribbles?.success * 2;

                    let totalPoints =
                      minutesPoints +
                      ratingPoints +
                      shotsPoints +
                      goalPoints +
                      goalsConcededPoints +
                      goalAssistsPoints +
                      goalSavesPoints +
                      passesPoints +
                      foulsPoints +
                      yellowCardPoints +
                      redCardPoints +
                      tackleBlockPoints +
                      tackleInterceptionPoints +
                      duelPoints +
                      dribblePoints;

                    let totalPointsCaptain = 2 * totalPoints;

                    teamData?.team?.forEach((teamData) => {
                      if (teamData.id == data?.player?.id) {
                        convertedTeam.push({
                          ...teamData,
                          point: totalPointsCaptain,
                        });
                      }
                    });
                  });
                }

                // for vice-captain find the data

                if (checkViceCaptain) {
                  data?.statistics?.forEach((stats) => {
                    // 1st Point
                    let minutesPoints =
                      stats?.games?.minutes == null
                        ? 0
                        : parseInt(parseInt(stats?.games?.minutes) / 10);

                    // 2nd Point
                    let ratingPoints =
                      stats?.games?.rating == null
                        ? 0
                        : parseInt(stats?.games?.rating);

                    // 3rd Point
                    let shotsPoints =
                      parseInt(
                        stats?.shots?.on == null ? 0 : stats?.shots?.on
                      ) * 3;

                    // 4th Point
                    let goalPoints =
                      stats?.goals?.total == null
                        ? 0
                        : parseInt(stats?.goals?.total) * 10;

                    // 5th Point
                    let goalsConcededPoints =
                      stats?.goals?.conceded == null
                        ? 0
                        : -parseInt(stats?.goals?.conceded) * 10;

                    // 6th Point
                    let goalAssistsPoints =
                      stats?.goals?.assists == null
                        ? 0
                        : parseInt(stats?.goals?.assists) * 5;

                    // 7th Point
                    let goalSavesPoints =
                      stats?.goals?.saves == null
                        ? 0
                        : parseInt(stats?.goals?.saves) * 10;

                    // 8th Point
                    let passesPoints = parseInt(
                      stats?.passes?.accuracy == null
                        ? 0
                        : stats.passes.accuracy
                    );

                    // 9th Point
                    let foulsPoints =
                      stats?.fouls?.committed == null
                        ? 0
                        : -parseInt(stats?.fouls?.committed) * 3;

                    // 10th Point
                    let yellowCardPoints =
                      stats?.cards?.yellow == null
                        ? 0
                        : -parseInt(stats?.cards?.yellow) * 5;

                    // 11th Point
                    let redCardPoints =
                      stats?.cards?.red == null
                        ? 0
                        : -parseInt(stats?.cards?.red) * 10;

                    // 12th point
                    let tackleBlockPoints =
                      stats?.tackles?.blocks == null
                        ? 0
                        : parseInt(stats?.tackles?.blocks) * 3;

                    // 13th point
                    let tackleInterceptionPoints =
                      stats?.tackles?.interceptions == null
                        ? 0
                        : parseInt(stats?.tackles?.interceptions) * 3;

                    // 14th point
                    let duelPoints =
                      stats?.duels?.won == null
                        ? 0
                        : parseInt(stats?.duels?.won) * 2;

                    // 15th point
                    let dribblePoints =
                      stats?.dribbles?.success == null
                        ? 0
                        : stats?.dribbles?.success * 2;

                    let totalPoints =
                      minutesPoints +
                      ratingPoints +
                      shotsPoints +
                      goalPoints +
                      goalsConcededPoints +
                      goalAssistsPoints +
                      goalSavesPoints +
                      passesPoints +
                      foulsPoints +
                      yellowCardPoints +
                      redCardPoints +
                      tackleBlockPoints +
                      tackleInterceptionPoints +
                      duelPoints +
                      dribblePoints;

                    let totalPointsViceCaptain = 1.5 * totalPoints;

                    teamData?.team?.forEach((teamData) => {
                      if (teamData.id == data?.player?.id) {
                        convertedTeam.push({
                          ...teamData,
                          point: totalPointsViceCaptain,
                        });
                      }
                    });
                  });
                }
              });

              let resultMap = new Map(
                teamData?.team.map((data) => [data?.id, data])
              );

              convertedTeam.forEach((data) => resultMap.set(data.id, data));

              const updatedArray = Array.from(resultMap.values());

              totalTeamPoints = convertedTeam.reduce(
                (acc, teamData) => acc + Number(teamData?.point),
                0
              );

              await new Promise((resolve, reject) => {
                pool.query(
                  process.env.UPDATE_USER_TEAM,
                  [
                    JSON.stringify(updatedArray),
                    totalTeamPoints,
                    match_fixture_id,
                    teamData?.user_id,
                    contest_id,
                  ],
                  (updateErr, updateResult) => {
                    if (updateErr) {
                      reject(updateErr);
                    }
                    resolve();
                  }
                );
              });
            }

            callback("", {
              status: 1,
              message: "Points updated successfully!",
            });
          } catch (error) {
            callback(error);
          }
        } else {
          callback("", { status: 0, result: result });
        }
      }
    );
  },
  fantasyPlayerPoints: async (match_fixture_id, player_id, callback) => {
    try {
      let playersStatistics = [];
      const options = {
        method: "GET",
        url: "https://api-football-v1.p.rapidapi.com/v3/fixtures/players",
        params: { fixture: match_fixture_id },
        headers: {
          "X-RapidAPI-Key": process.env.RAPID_API_KEY,
          "X-RapidAPI-Host": process.env.RAPID_API_HOST,
        },
      };

      const response = await axios.request(options);
      let allPlayersStatistics = response?.data?.response;

      allPlayersStatistics[0]?.players.forEach((data) => {
        let checkPlayer = data?.player?.id == player_id;
        if (checkPlayer) {
          playersStatistics.push(data);
        }
      });

      allPlayersStatistics[1]?.players.forEach((data) => {
        let checkPlayer = data?.player?.id == player_id;
        if (checkPlayer) {
          playersStatistics.push(data);
        }
      });
      if (playersStatistics.length > 0) {
        let playerId = playersStatistics[0]?.player?.id;
        let playerName = playersStatistics[0]?.player?.name;
        let playerPhoto = playersStatistics[0]?.player?.photo;

        let stats = playersStatistics[0]?.statistics[0];

        // 1st Point
        let minutesPoints =
          stats?.games?.minutes == null
            ? 0
            : parseInt(parseInt(stats?.games?.minutes) / 10);

        let minutes =
          stats?.games?.minutes == null ? 0 : parseInt(stats?.games?.minutes);

        // 2nd Point
        let ratingPoints =
          stats?.games?.rating == null ? 0 : parseInt(stats?.games?.rating);

        let rating =
          stats?.games?.rating == null ? 0 : parseInt(stats?.games?.rating);

        // 3rd Point
        let shotsPoints =
          parseInt(stats?.shots?.on == null ? 0 : stats?.shots?.on) * 3;

        let shots = parseInt(stats?.shots?.on == null ? 0 : stats?.shots?.on);

        // 4th Point
        let goalPoints =
          stats?.goals?.total == null ? 0 : parseInt(stats?.goals?.total) * 10;

        let goal =
          stats?.goals?.total == null ? 0 : parseInt(stats?.goals?.total);

        // 5th Point
        let goalsConcededPoints =
          stats?.goals?.conceded == null
            ? 0
            : -parseInt(stats?.goals?.conceded) * 10;

        let goalsConceded =
          stats?.goals?.conceded == null ? 0 : parseInt(stats?.goals?.conceded);

        // 6th Point
        let goalAssistsPoints =
          stats?.goals?.assists == null
            ? 0
            : parseInt(stats?.goals?.assists) * 5;

        let goalAssists =
          stats?.goals?.assists == null ? 0 : parseInt(stats?.goals?.assists);

        // 7th Point
        let goalSavesPoints =
          stats?.goals?.saves == null ? 0 : parseInt(stats?.goals?.saves) * 10;

        let goalSaves =
          stats?.goals?.saves == null ? 0 : parseInt(stats?.goals?.saves);

        // 8th Point
        let passesPoints = parseInt(
          stats?.passes?.accuracy == null ? 0 : stats.passes.accuracy
        );

        let passes = parseInt(
          stats?.passes?.accuracy == null ? 0 : stats.passes.accuracy
        );

        // 9th Point
        let foulsPoints =
          stats?.fouls?.committed == null
            ? 0
            : -parseInt(stats?.fouls?.committed) * 3;

        let fouls =
          stats?.fouls?.committed == null
            ? 0
            : parseInt(stats?.fouls?.committed);

        // 10th Point
        let yellowCardPoints =
          stats?.cards?.yellow == null
            ? 0
            : -parseInt(stats?.cards?.yellow) * 5;

        let yellowCard =
          stats?.cards?.yellow == null ? 0 : parseInt(stats?.cards?.yellow);

        // 11th Point
        let redCardPoints =
          stats?.cards?.red == null ? 0 : -parseInt(stats?.cards?.red) * 10;

        let redCard =
          stats?.cards?.red == null ? 0 : parseInt(stats?.cards?.red);

        // 12th point
        let tackleBlockPoints =
          stats?.tackles?.blocks == null
            ? 0
            : parseInt(stats?.tackles?.blocks) * 3;

        let tackleBlock =
          stats?.tackles?.blocks == null ? 0 : parseInt(stats?.tackles?.blocks);

        // 13th point
        let tackleInterceptionPoints =
          stats?.tackles?.interceptions == null
            ? 0
            : parseInt(stats?.tackles?.interceptions) * 3;

        let tackleInterception =
          stats?.tackles?.interceptions == null
            ? 0
            : parseInt(stats?.tackles?.interceptions);

        // 14th point
        let duelPoints =
          stats?.duels?.won == null ? 0 : parseInt(stats?.duels?.won) * 2;

        let duel = stats?.duels?.won == null ? 0 : parseInt(stats?.duels?.won);

        // 15th point
        let dribblePoints =
          stats?.dribbles?.success == null ? 0 : stats?.dribbles?.success * 2;

        let dribble =
          stats?.dribbles?.success == null ? 0 : stats?.dribbles?.success;

        let totalPoints =
          minutesPoints +
          ratingPoints +
          shotsPoints +
          goalPoints +
          goalsConcededPoints +
          goalAssistsPoints +
          goalSavesPoints +
          passesPoints +
          foulsPoints +
          yellowCardPoints +
          redCardPoints +
          tackleBlockPoints +
          tackleInterceptionPoints +
          duelPoints +
          dribblePoints;

        callback("", {
          status: 1,
          player: { playerId, playerName, playerPhoto },
          points: {
            minutesPoints,
            ratingPoints,
            shotsPoints,
            goalPoints,
            goalsConcededPoints,
            goalAssistsPoints,
            goalSavesPoints,
            passesPoints,
            foulsPoints,
            yellowCardPoints,
            redCardPoints,
            tackleBlockPoints,
            tackleInterceptionPoints,
            duelPoints,
            dribblePoints,
          },
          calculations: {
            minutes: `${minutes} / 10`,
            rating: `${rating} * 1`,
            shots: `${shots} * 3`,
            goal: `${goal} * 10`,
            goalsConceded: `-ve ${goalsConceded} * 10`,
            goalAssists: `${goalAssists} * 5`,
            goalSaves: `${goalSaves} * 10`,
            passes: `${passes} * 1`,
            fouls: `-ve ${fouls} * 3`,
            yellowCard: `-ve ${yellowCard} * 5`,
            redCard: `-ve ${redCard} * 10`,
            tackleBlock: `${tackleBlock} * 3`,
            tackleInterception: `${tackleInterception} * 3`,
            duel: `${duel} * 2`,
            dribble: `${dribble} * 2`,
          },
          totalPoints: { totalPoints },
        });
      } else {
        callback("", { status: 0, message: "Player Statistics Not Found!" });
      }
    } catch (error) {
      callback(error);
    }
  },
};
