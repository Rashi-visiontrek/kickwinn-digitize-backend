// const express = require("express");
// const router = express.Router();
// const { syncCalendar , getFixtures } = require("./Calendar.controller");

// // POST /api/calendar/sync
// router.post("/sync", syncCalendar);
// router.get("/", getFixtures);

// module.exports = router;


const express = require("express");
const router = express.Router();
const { fetchCalendar, getCalendar } = require("./Calendar.controller");

// Fetch from RapidAPI and insert
router.post("/fetch", fetchCalendar);

// Get all saved fixtures from DB
router.get("/", getCalendar);

module.exports = router;
