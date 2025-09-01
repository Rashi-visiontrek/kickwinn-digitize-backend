// const { insertFixtures , getFixtures} = require("./Calendar.service");

// async function syncCalendar(req, res) {
//   try {
//     const fixtures = req.body.response; // API data should come here
//     if (!Array.isArray(fixtures)) {
//       return res.status(400).json({ error: "Invalid data format" });
//     }

//     const result = await insertFixtures(fixtures);
//     res.json(result);
//   } catch (error) {
//     console.error("Calendar Sync Error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// }

// async function getFixtures(req, res) {
//   try {
//     const fixtures = await fetchFixtures();
//     res.json(fixtures);
//   } catch (error) {
//     console.error("Get Fixtures Error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// }

// module.exports = { syncCalendar , getFixtures };



// const { insertFixtures, fetchFixtures } = require("./Calendar.service");

// async function syncCalendar(req, res) {
//   try {
//     const fixtures = req.body;
//     if (!Array.isArray(fixtures)) {
//       return res.status(400).json({ error: "Invalid data format" });
//     }
//     const result = await insertFixtures(fixtures);
//     res.json(result);
//   } catch (error) {
//     console.error("Calendar Sync Error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// }

// async function syncCalendar(req, res) {
//   try {
//     const fixtures = req.body; // 👈 accept array directly
//     if (!Array.isArray(fixtures)) {
//       return res.status(400).json({ error: "Invalid data format, expected an array" });
//     }

//     const result = await insertFixtures(fixtures);
//     res.json(result);
//   } catch (error) {
//     console.error("Calendar Sync Error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// }


// async function getFixtures(req, res) {
//   try {
//     const fixtures = await fetchFixtures();
//     res.json(fixtures);
//   } catch (error) {
//     console.error("Get Fixtures Error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// }

// module.exports = { syncCalendar, getFixtures };




//updated 
const { fetchAndSaveFixtures, getAllFixtures } = require("./Calendar.service");

// POST /api/calendar/fetch
async function fetchCalendar(req, res) {
  try {
    const result = await fetchAndSaveFixtures();
    res.json(result);
  } catch (error) {
    console.error("Calendar Fetch Error:", error);
    res.status(500).json({ error: "Failed to fetch fixtures" });
  }
}

// GET /api/calendar
async function getCalendar(req, res) {
  try {
    const fixtures = await getAllFixtures();
    res.json({ count: fixtures.length, fixtures });
  } catch (error) {
    console.error("Calendar Get Error:", error);
    res.status(500).json({ error: "Failed to fetch from DB" });
  }
}

module.exports = { fetchCalendar, getCalendar };
