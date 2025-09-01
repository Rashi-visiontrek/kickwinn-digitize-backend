const { promise_pool } = require("../database");

module.exports = {
  getLiveScore: async () => {
    try {
      const [row] = await promise_pool.query(
        process.env.GET_CURRENT_MATCH_UPDATE
      );
      return [null, row];
    } catch (e) {
      return ["error in get live score", null];
    }
  },

  insertIntoSmsSent: async (
    msisdn,
    trxid,
    type_event,
    packType,
    service,
    message,
    request,
    response
  ) => {
    try {
      const [ok] = await promise_pool.query(
        process.env.INSERT_INTO_SMS_SENT,
        [
            msisdn,
            trxid,
            type_event,
            service,
            message,
            request,
            response
        ]
    );
      return [null, "Inserted into sms sent ->"];
    } catch (e) {
      console.log(e);
      return ["failed to insert into tbl sms sent"];
    }
  },
  getDailyUpcomingMatches: async () => {
    try {
      const [ok] = await promise_pool.query(process.env.GET_UPCOMING_MATCHES);
      return [null, ok ?? 0];
    } catch (e) {
      console.log(e, "ERROR GETTING UPCOMING MATCHES");
      return [e];
    }
  },
  checkUpcomingSent: async () => {
    try {
      const [rows] = await promise_pool.query(
        process.env.CHECK_UPCOMING_SENT_TODAY
      );
      return [null, rows[0]?.UPCOMING_SENT || 0];
    } catch (e) {
      console.log(e, "UPCOMING SENT ->");
      return [e];
    }
  },
  // send daily matches reinder
  getTodayMatchFromDb: async () => {
    try {
      const [row] = await promise_pool.query(
        process.env.GET_TODAY_MATCHES_DATAILS
      );
      return [null, row]
    } catch (e) {
      return [e]
    }
  },
  getMsisdnForCurrrentMatchAlert: async () => {
    try {
      const [row] = await promise_pool.query(
        process.env.GET_CURRENT_MATCH_PENDING_MSISDN
      );
      return [null, row]
    } catch (e) {
      return [e]
    }
  }
};
