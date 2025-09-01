const pool = require("../database");

module.exports = {
  updateAlertForLive: async (id, status, userCancelLiveAlert) => {
    const tableUpdateQuery = new Promise((resolve, reject) => {
      let query = ``;
      if (userCancelLiveAlert) {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertLiveMatch=0,alertBeforeMatch=0
        WHERE id = ${id}`;
      } else {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertLiveMatch=1,alertBeforeMatch=0
        WHERE id = ${id}`;
      }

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
      const statusUpdated = await tableUpdateQuery;
      //   console.log(statusUpdated, "su");
    } catch (error) {
      console.log(error, "e");
    }
  },
  updateAlertForAfter: async (
    id,
    status,
    userCancelAlertAfter,
    updatePoints
  ) => {
    const tableUpdateQuery = new Promise((resolve, reject) => {
      let query = ``;
      if (updatePoints) {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertAfterMatch=1,pointsUpdated=1,alertLiveMatch=0,alertBeforeMatch=0
        WHERE id = ${id}`;
      } else if (userCancelAlertAfter) {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertAfterMatch=0,alertLiveMatch=0,alertBeforeMatch=0
        WHERE id = ${id}`;
      } else {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertAfterMatch=1,alertLiveMatch=0,alertBeforeMatch=0
        WHERE id = ${id}`;
      }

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
      const statusUpdated = await tableUpdateQuery;
      //   console.log(statusUpdated, "su");
    } catch (error) {
      console.log(error, "e");
    }
  },
  updateAlertForBefore: async (id, status, userCancelAlertBefore) => {
    const tableUpdateQuery = new Promise((resolve, reject) => {
      let query = ``;
      if (userCancelAlertBefore) {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertAfterMatch=0,alertBeforeMatch=0,alertLiveMatch=0
        WHERE id = ${id}`;
      } else {
        query = `UPDATE user_teams
        SET matchStatus = '${status}',alertAfterMatch=0,alertBeforeMatch=1,alertLiveMatch=0
        WHERE id = ${id}`;
      }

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
      const statusUpdated = await tableUpdateQuery;
      //   console.log(statusUpdated, "su");
    } catch (error) {
      console.log(error, "e");
    }
  },
};
