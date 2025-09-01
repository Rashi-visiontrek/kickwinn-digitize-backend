const { result } = require("lodash");
const {
  weeklyMatchesService,
  liveMatchesService,
  currentMatchesService,
  recentMatchesService,
  allMatchesService,
  matchPredictionService,
  teamLineupsService,
  matchesByDateService,
  teamStatisticsService,
  playerStatisticsService,
  teamStandingsService,
  playerTopScoresService,
  playerTopAssistsService,
  matchService,
  liveMatchesAllService,
  testMatchesByDateService,
  loginService,
  signupService,
  getUserTeamService,
  getUserPointsService,
  playerTopScorersService,
recentMatchesEPLService,
EPLliveMatchesService,
EPLweeklyMatchesService
//  getTopPlayers, 
} = require("./football.service");
// const {  } = require("../services/football.service");

module.exports = {
  weeklyMatches: (req, res) => {
    const { timezone } = req.body;

    weeklyMatchesService(timezone, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },
//epl weekly matches
  EPLweeklyMatches: (req, res) => {
    const { timezone } = req.body;

    EPLweeklyMatchesService(timezone, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

  liveMatches: (req, res) => {
    const { timezone, date } = req.body;

    liveMatchesService(timezone, date, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },
//epl live matches 
  EPLliveMatches: (req, res) => {
    const { timezone, date } = req.body;

    EPLliveMatchesService(timezone, date, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

  currentMatches: (req, res) => {
    const { timezone } = req.body;

    currentMatchesService(timezone, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

  recentMatches: (req, res) => {
    const { timezone } = req.body;
    recentMatchesService(timezone, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

 recentMatchesEPL: (req, res) => {
    const { timezone } = req.body;
    recentMatchesEPLService(timezone, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

  allMatches: (req, res) => {
    const { startDate, endDate } = req.body;
    allMatchesService(startDate, endDate, (err, result) => {
      if (err) {
        // console.log(err, "err");
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ result });
    });
  },

  matchPrediction: (req, res) => {
    const { id } = req.params;
    matchPredictionService(id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },
  teamLineups: (req, res) => {
    const { fixtureId, teamId } = req.params;
    teamLineupsService(fixtureId, teamId, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },

  matchesByDate: (req, res) => {
    const { date } = req.params;
    const { timezone } = req.body;

    matchesByDateService(date, timezone, (err, result) => {
      if (err) {
        // console.log(err, "error");
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ response: result });
    });
  },
  teamStatistics: (req, res) => {
    const { fixtureId, homeTeamId, awayTeamId } = req.params;
    teamStatisticsService(fixtureId, homeTeamId, awayTeamId, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  playerStatistics: (req, res) => {
    const { id } = req.params;
    playerStatisticsService(id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  teamStandings: (req, res) => {
    teamStandingsService((err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  playerTopScores: (req, res) => {
    playerTopScoresService((err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  playerTopAssists: (req, res) => {
    playerTopAssistsService((err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  match: (req, res) => {
    const { id } = req.params;
    matchService(id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  liveMatchesAll: (req, res) => {
    liveMatchesAllService((err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  testMatchesByDate: (req, res) => {
    testMatchesByDateService((err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },

  login: (req, res) => {
    const { number, password } = req.body;
    loginService(number, password, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json(result);
    });
  },
  logout: (req, res) => {
    res.cookie("jwt", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    res.status(200).json("logouted successfully");
  },
  signup: (req, res) => {
    const { number, password, name } = req.body;
    signupService(number, password, name,process.env.OPERATOR, (err, result) => {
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
  getUserPoints:(req,res)=>{
    const{userId}= req.body;
    console.log(userId,"==userid")
    getUserPointsService(userId,(err,result)=>{
      if(err){
        res.status(400).json({message:err});
        return;
      }
      res.status(200).json(result);
    })
  },
  
 //top players
getTopPlayers: (req, res) => {
  playerTopScorersService((err, data) => {
    if (err) {
      console.error("Top‑players error:", err.message);
      return res.status(502).json({ message: "Failed to fetch top players" });
    }
    return res.status(200).json(data);
  });
}

 };


