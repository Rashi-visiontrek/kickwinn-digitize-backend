const { getWeeklyFixtures } = require("../../helper/weeklyFixtures");
const { getLiveMatchesForToday } = require("../../helper/liveFixtures");
const { getCurrentMatches } = require("../../helper/dailyFixtures");
const transformFixture = require("../../helper/transformResponse");
const getTopPlayers = require("../../helper/getTopPlayers");

const moment = require("moment");
const axios = require("axios");
const pool = require("../../database");
const jwt = require("jsonwebtoken");

module.exports = {
  weeklyMatchesService: async (timezone, callback) => {
    const today = new Date().toISOString().split("T")[0];
    const initialDate = moment(today, "YYYY-MM-DD");

    const newDate = initialDate.add(14, "days");

    const formattedDate = newDate.format("YYYY-MM-DD");
    try {
      const response = await getWeeklyFixtures(
        process.env.LEAGUE,
        process.env.SEASON,
        today,
        formattedDate,
        timezone
      );
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },
//epl weekly matches
  EPLweeklyMatchesService: async (timezone, callback) => {
    const today = new Date().toISOString().split("T")[0];
    const initialDate = moment(today, "YYYY-MM-DD");

    const newDate = initialDate.add(14, "days");

    const formattedDate = newDate.format("YYYY-MM-DD");
    try {
      const response = await getWeeklyFixtures(
        process.env.EPL_LEAGUE,
        process.env.SEASON,
        today,
        formattedDate,
        timezone
      );
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },
  liveMatchesService: async (timezone, date, callback) => {
    try {
      const response = await getLiveMatchesForToday(
        process.env.LEAGUE,
        process.env.SEASON,
        timezone,
        date
      );
      //   res.status(200).json({ response: response });
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },

//epl live matches
 EPLliveMatchesService: async (timezone, date, callback) => {
    try {
      const response = await getLiveMatchesForToday(
        process.env.EPL_LEAGUE,
        process.env.SEASON,
        timezone,
        date
      );
      //   res.status(200).json({ response: response });
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },
  currentMatchesService: async (timezone, callback) => {
    const today = new Date().toISOString().split("T")[0];
    try {
      const response = await getCurrentMatches(
        process.env.LEAGUE,
        process.env.SEASON,
        today,
        timezone
      );
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },

  recentMatchesService: async (timezone, callback) => {
    const today = new Date().toISOString().split("T")[0];
    const initialDate = moment(today, "YYYY-MM-DD");

    const newDate = initialDate.subtract(14, "days");

    const formattedDate = newDate.format("YYYY-MM-DD");

    try {
      const response = await getWeeklyFixtures(
        process.env.LEAGUE,
        process.env.SEASON,
        formattedDate,
        today,
        timezone
      );
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },
  recentMatchesEPLService: async (timezone, callback) => {
    const today = new Date().toISOString().split("T")[0];
    const initialDate = moment(today, "YYYY-MM-DD");

    const newDate = initialDate.subtract(14, "days");

    const formattedDate = newDate.format("YYYY-MM-DD");

    try {
      const response = await getWeeklyFixtures(
        process.env.EPL_LEAGUE,
        process.env.SEASON,
        formattedDate,
        today,
        timezone
      );
      callback("", response);
    } catch (error) {
      callback(error);
    }
  },

  allMatchesService: async (startDate, endDate, callback) => {
    // console.log({ startDate, endDate }, "date");
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
      params: {
        league: process.env.LEAGUE,
        season: process.env.SEASON,
        from: startDate,
        to: endDate,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      // console.log(response, "response.......");
      const modifiedResponse = response?.data?.response?.map(transformFixture);
      callback("", modifiedResponse);
    } catch (error) {
      callback(error);
    }
  },

  matchPredictionService: async (id, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/predictions",
      params: { fixture: id },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const data = response?.data?.response[0];

      let homeTeamWinPercentage = parseInt(
        data?.predictions?.percent?.home,
        10
      );
      let drawPercentage = parseInt(data?.predictions?.percent?.draw, 10);
      let awayTeamWinPercentage = parseInt(
        data?.predictions?.percent?.away,
        10
      );

      let homeTeamName = data?.teams?.home?.name;
      let homeTeamLogo = data?.teams?.home?.logo;
      let homeTeamFormString = data?.teams?.home?.league?.form;
      let homeTeamForm = homeTeamFormString?.split("").slice(0, 5);
      let awayTeamName = data?.teams?.away?.name;
      let awayTeamLogo = data?.teams?.away?.logo;
      let awayTeamFormString = data?.teams?.away?.league?.form;
      let awayTeamForm = awayTeamFormString?.split("").slice(0, 5);

      let transformedData = {
        homeTeamWinPercentage,
        drawPercentage,
        awayTeamWinPercentage,
        homeTeamName,
        awayTeamName,
        homeTeamLogo,
        awayTeamLogo,
        homeTeamForm,
        awayTeamForm,
      };

      callback("", transformedData);
    } catch (error) {
      callback(error);
    }
  },

  teamLineupsService: async (fixtureId, teamId, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures/lineups",
      params: {
        fixture: fixtureId,
        team: teamId,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      callback("", response?.data?.response);
      // res.status(200).json({ response: response?.data?.response });
    } catch (error) {
      callback(error);
    }
  },

  matchesByDateService: async (date, timezone, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
      params: {
        date: date,
        league: process.env.LEAGUE,
        season: process.env.SEASON,
        timezone: timezone,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const modifiedResponse = response.data.response.map(transformFixture);
      callback("", modifiedResponse);
    } catch (error) {
      callback(error);
    }
  },
  teamStatisticsService: async (
    fixtureId,
    homeTeamId,
    awayTeamId,
    callback
  ) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures/statistics",
      params: { fixture: fixtureId },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      let teamStatistics = response?.data?.response;
      if (response?.data?.response?.length > 0) {
        let homeTeamStatistics = response?.data?.response?.filter(
          (data) => data?.team?.id == homeTeamId
        );
        let awayTeamStatistics = response?.data?.response?.filter(
          (data) => data?.team?.id == awayTeamId
        );

        const convertToPercentage = (value) => {
          let max;
          if (value == null) {
            max = 0;
          } else if (value <= 5) {
            max = 10;
          } else if (value <= 10) {
            max = 20;
          } else if (value <= 20) {
            max = 30;
          } else if (value <= 30) {
            max = 45;
          } else if (value > 100) {
            max = 1000;
          } else {
            max = 60; // Default maximum value
          }
          return (value / max) * 100;
        };

        let homeTeamShotsOnGoal = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Shots insidebox"
        );
        let homeTeamShotsOffGoal = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Shots outsidebox"
        );
        let homeTeamTotalShots = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Total Shots"
        );
        let homeTeamFouls = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Fouls"
        );
        let homeTeamCorner = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Corner Kicks"
        );
        let homeTeamOffsides = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Offsides"
        );
        let homeTeamPossession = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Ball Possession"
        );
        let homeTeamYellowCard = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Yellow Cards"
        );
        let homeTeamRedCard = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Red Cards"
        );
        let homeTeamPasses = homeTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Total passes"
        );

        let awayTeamShotsOnGoal = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Shots insidebox"
        );
        let awayTeamShotsOffGoal = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Shots outsidebox"
        );
        let awayTeamTotalShots = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Total Shots"
        );
        let awayTeamFouls = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Fouls"
        );
        let awayTeamCorner = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Corner Kicks"
        );
        let awayTeamOffsides = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Offsides"
        );
        let awayTeamPossession = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Ball Possession"
        );
        let awayTeamYellowCard = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Yellow Cards"
        );
        let awayTeamRedCard = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Red Cards"
        );
        let awayTeamPasses = awayTeamStatistics[0]?.statistics?.filter(
          (data) => data?.type == "Total passes"
        );

        let homeTeamShotsOnGoalPer = convertToPercentage(
          homeTeamShotsOnGoal[0]?.value
        );
        let homeTeamShotsOffGoalPer = convertToPercentage(
          homeTeamShotsOffGoal[0]?.value
        );
        let homeTeamTotalShotsPer = convertToPercentage(
          homeTeamTotalShots[0]?.value
        );
        let homeTeamFoulsPer = convertToPercentage(homeTeamFouls[0]?.value);
        let homeTeamCornerPer = convertToPercentage(homeTeamCorner[0]?.value);
        let homeTeamOffsidesPer = convertToPercentage(
          homeTeamOffsides[0]?.value
        );
        let homeTeamYellowCardPer = convertToPercentage(
          homeTeamYellowCard[0]?.value
        );
        let homeTeamRedCardPer = convertToPercentage(homeTeamRedCard[0]?.value);
        let homeTeamPassesPer = convertToPercentage(homeTeamPasses[0]?.value);

        let awayTeamShotsOnGoalPer = convertToPercentage(
          awayTeamShotsOnGoal[0]?.value
        );
        let awayTeamShotsOffGoalPer = convertToPercentage(
          awayTeamShotsOffGoal[0]?.value
        );
        let awayTeamTotalShotsPer = convertToPercentage(
          awayTeamTotalShots[0]?.value
        );
        let awayTeamFoulsPer = convertToPercentage(awayTeamFouls[0]?.value);
        let awayTeamCornerPer = convertToPercentage(awayTeamCorner[0]?.value);
        let awayTeamOffsidesPer = convertToPercentage(
          awayTeamOffsides[0]?.value
        );
        let awayTeamYellowCardPer = convertToPercentage(
          awayTeamYellowCard[0]?.value
        );
        let awayTeamRedCardPer = convertToPercentage(awayTeamRedCard[0]?.value);
        let awayTeamPassesPer = convertToPercentage(awayTeamPasses[0]?.value);

        callback("", {
          status: 1,
          response: response?.data?.response,
          data: {
            homeTeamPossession: homeTeamPossession[0]?.value,
            homeTeamRedCardPer,
            homeTeamShotsOnGoalPer,
            homeTeamShotsOffGoalPer,
            homeTeamTotalShotsPer,
            homeTeamYellowCardPer,
            homeTeamPassesPer,
            homeTeamFoulsPer,
            homeTeamCornerPer,
            homeTeamOffsidesPer,
            awayTeamShotsOnGoalPer,
            awayTeamTotalShotsPer,
            awayTeamFoulsPer,
            awayTeamYellowCardPer,
            awayTeamOffsidesPer,
            awayTeamPossession: awayTeamPossession[0]?.value,
            awayTeamShotsOffGoalPer,
            awayTeamRedCardPer,
            awayTeamPassesPer,
            awayTeamCornerPer,

            homeTeamShotsOnGoal: homeTeamShotsOnGoal[0]?.value,
            homeTeamShotsOffGoal: homeTeamShotsOffGoal[0]?.value,
            homeTeamTotalShots: homeTeamTotalShots[0]?.value,
            homeTeamFouls: homeTeamFouls[0]?.value,
            homeTeamCorner: homeTeamCorner[0]?.value,
            homeTeamOffsides: homeTeamOffsides[0]?.value,
            homeTeamYellowCard: homeTeamYellowCard[0]?.value,
            homeTeamRedCard: homeTeamRedCard[0]?.value,
            homeTeamPasses: homeTeamPasses[0]?.value,
            awayTeamShotsOnGoal: awayTeamShotsOnGoal[0]?.value,
            awayTeamShotsOffGoal: awayTeamShotsOffGoal[0]?.value,
            awayTeamTotalShots: awayTeamTotalShots[0]?.value,
            awayTeamFouls: awayTeamFouls[0]?.value,
            awayTeamCorner: awayTeamCorner[0]?.value,
            awayTeamOffsides: awayTeamOffsides[0]?.value,
            awayTeamYellowCard: awayTeamYellowCard[0]?.value,
            awayTeamRedCard: awayTeamRedCard[0]?.value,
            awayTeamPasses: awayTeamPasses[0]?.value,

            awayTeamName: awayTeamStatistics[0]?.team?.name,
            homeTeamName: homeTeamStatistics[0]?.team?.name,
            homeTeamLogo: homeTeamStatistics[0]?.team?.logo,
            awayTeamLogo: awayTeamStatistics[0]?.team?.logo,
          },
        });
      } else {
        callback("", {
          status: 0,
          response: response?.data?.response,
          data: {},
        });
      }
    } catch (error) {
      callback(error);
    }
  },

  playerStatisticsService: async (id, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/players",
      params: {
        id: id,
        league: process.env.LEAGUE,
        season: process.env.SEASON,
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const player = response?.data?.response[0]?.player;
      const statistics = response?.data?.response[0]?.statistics;
      callback("", {
        response: {
          player,
          statistics,
        },
      });
    } catch (error) {
      callback(error);
    }
  },
  teamStandingsService: async (callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/standings",
      params: {
        season: process.env.SEASON,
        league: process.env.LEAGUE,
      },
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
  playerTopScoresService: async (callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/players/topscorers",
      params: {
        league: process.env.LEAGUE,
        season: process.env.SEASON,
      },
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
  playerTopAssistsService: async (callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/players/topassists",
      params: {
        league: process.env.LEAGUE,
        season: process.env.SEASON,
      },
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

  matchService: async (id, callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
      params: { id: id },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const modifiedResponse = response?.data?.response?.map(transformFixture);

      console.log(modifiedResponse?.[0]?.matchStatus,'mr');
      
      callback("", { message: modifiedResponse });
    } catch (error) {
      callback(error);
    }
  },

  liveMatchesAllService: async (callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
      params: { live: "all" },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const modifiedResponse = response?.data?.response?.map(transformFixture);
      callback("", { message: modifiedResponse });
    } catch (error) {
      callback(error);
    }
  },
  testMatchesByDateService: async (callback) => {
    const options = {
      method: "GET",
      url: "https://api-football-v1.p.rapidapi.com/v3/fixtures",
      params: {
        date: "2024-04-10",
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": process.env.RAPID_API_HOST,
      },
    };

    try {
      const response = await axios.request(options);
      const modifiedResponse = response?.data?.response?.map(transformFixture);
      callback("", { message: modifiedResponse });
    } catch (error) {
      callback(error);
    }
  },

  loginService: (number, password, callback) => {
    // const query = process.env.LOGIN_QUERY.replace("<replace>", `'${number}'`);
    pool.query(
      process.env.FIND_USER_BY_NUMBER_QUERY,
      [number],
      (err, result) => {
        if (err) {
          callback(err);
        }
        if (result) {
          if (result.length <= 0) {
            callback("Email or Password is invalid!");
          } else {
            if (result[0].user_password === password) {
              const token = jwt.sign(
                {
                  id: result[0].id,
                  user_number: result[0]?.user_number,
                },
                process.env.JWT_SECRET,
                {
                  expiresIn: "2d",
                }
              );
              callback("", {
                id: result[0].id,
                user_number: result[0].user_number,
                user_name: result[0]?.user_name,
                user_wallet: result[0]?.user_wallet,
                operator: result[0]?.operator,
                // operator: process.env.OPERATOR,
                token: token,
              });
            } else {
              callback("Email or Password is invalid!");
            }
          }
        }
      }
    );
  },

  signupService: (number, password, name, operator, callback) => {
    // const query = process.env.LOGIN_QUERY.replace("<replace>", `'${number}'`);

    pool.query(process.env.FIND_USER_BY_NUMBER_QUERY,[number], (err, result) => {
      if (err) {
        callback(err);
      }
      if (result) {
        if (result.length <= 0) {

          pool.query(process.env.INSERT_INTO_USERS_TBL,[number,password,name,operator], (err, result) => {
            if (err) {
              callback(err);
            }
            if (result) {

              pool.query(process.env.FIND_USER_BY_NUMBER_QUERY,[number], (error, result) => {
                if (error) {
                  callback(error);
                }
                if (result) {
                  const token = jwt.sign(
                    { id: result[0].id, user_number: result[0]?.user_number },
                    process.env.JWT_SECRET,
                    {
                      expiresIn: "2d",
                    }
                  );

                  callback("", {
                    id: result[0].id,
                    user_number: result[0].user_number,
                    user_name: result[0]?.user_name,
                    user_wallet: result[0]?.user_wallet,
                    operator: result[0]?.operator,
                    token: token,
                  });
                }
              });
            }
          });
        } else {
          callback("Number already exists!");
        }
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

  getUserPointsService:(userId,callback)=>{
    pool.query(
      process.env.TotalPoints,
      [userId],
      (err,result)=>{
        if(err){
          return callback(err)
        }
        else{
          return callback('',result)
        }
      }
    )
  }

 };

 //top players
 
module.exports.playerTopScorersService = async (callback) => {
  try {
    const list = await getTopPlayers(process.env.LEAGUE, process.env.SEASON);
    callback("", list);            // send bare array back to controller
  } catch (err) {
    callback(err);
  }
};