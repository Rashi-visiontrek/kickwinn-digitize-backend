const formatForDisplay = require("../teamAbbreviation").formatForDisplay;
const moment=require("moment");

const transformFixture = (data) => {
  let winnerName;
  // console.log("dataaaa...",data,'data');

  if (data.fixture?.status?.long === "Not Started") {
    winnerName = null;
  } else if (data.teams.home.winner === true) {
    winnerName = data.teams.home.name;
  } else if (data.teams.away.winner === true) {
    winnerName = data.teams.away.name;
  } else if (
    data.goals.home === data.goals.away &&
    data.goals.home !== 0 &&
    data.goals.away !== 0
  ) {
    winnerName = "Draw";
  } else {
    winnerName = null;
  }

  let end_type = "";
  if(
    data.score?.penalty?.home || data.score?.penalty?.away 
  ) {
    // ends with penalty
    end_type = "PENALTY"
  } else if(
    data.score?.extratime?.home || data.score?.extratime?.away
  ) {
    // ends with extra time
    end_type = "EXTRA_TIME"
  } else if(
    data.score?.fulltime?.home || data.score?.fulltime?.home
  ) {
    // ends full time 
    end_type = "FULL_TIME"
  } else {
    end_type = "HALF_TIME"
  }

  // let length=data?.events?.length;
  // const events=data?.events;
  // console.log(events,"events");   //array of objects
  // const eventsDetails=events[length-1];          //take the last value
  // console.log(eventsDetails?.time?.elapsed,"time");
  // let time=timeObject?.time?.

  const today = new Date().toISOString().split("T")[0];
    const initialDate = moment(today, 'YYYY-MM-DD');
    const formattedInitialDate=initialDate.format('YYYY-MM-DD')
    // const formattedInitialDate=today.format('YYYY-MM-DD')

    const newDate = initialDate.add(1, 'days');

    const formattedDate = newDate.format('YYYY-MM-DD');

    let date=data.fixture?.date?.split("T")[0];

    if(formattedDate==date){
       date="Tomorrow"
    }
    if(formattedInitialDate==date){

    // if(formattedInitialDate==today){
      date="Today"
    }

    let time = data.fixture?.date;
    let timeObj = new Date(time);
    let convertedTime = timeObj.toISOString();

     const transformed = {
       fixture_id: data.fixture?.id?.toString(),
       homeTeamId:data.teams?.home?.id,
       homeTeam: data.teams?.home?.name,
       homeLogo:data.teams?.home?.logo,
       awayTeamId:data.teams?.away?.id,
       awayTeam: data.teams?.away?.name,
       awayLogo:data.teams?.away?.logo,
       matchStatus: data.fixture?.status?.long,
       date: date,
       time:convertedTime,
       // time: data.fixture?.date?.split("T")[1].split("+")[0],
       timeZone: data.fixture?.timezone,
       venue: data.fixture?.venue.city,
       homeGoals: data.goals?.home?.toString(),
       awayGoals: data.goals?.away?.toString(),
       halfTime: `HT: H ${data.score?.halftime?.home || "0"}-${data.score?.halftime?.away || "0"} A`,
       fullTime: `FT: H ${data.score?.fulltime?.home || "0"}-${data.score?.fulltime?.away || "0"} A `,
       penalty: `PN: H ${data.score?.penalty?.home || "0"}-${ data.score?.penalty?.away || "0"} A`,
       end_type: end_type,
       winner: winnerName,
       events:data?.events,
       matchTime:data?.fixture?.status?.elapsed
       // events:eventsDetails
     };
   
     transformed.display = formatForDisplay(transformed);
     // console.log(transformed,'transformed data');
   
     return transformed;
};

module.exports = transformFixture;
// HT: H 0-0 A
// FT: H 3-3 A
// ET: H 3-2 A
// PN: H 1-2 A