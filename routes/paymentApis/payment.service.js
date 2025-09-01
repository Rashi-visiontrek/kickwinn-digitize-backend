const pool = require("../../database");

module.exports = {
  userWalletInfoService: async (user_id, callback) => {
    const query = `SELECT * FROM users WHERE id=${user_id}`;
    pool.query(query, (err, result) => {
      if (err) {
        callback(err);
        return;
      }
      callback("", result);
    });
  },
  addMoneyWalletService: (
    user_id,
    user_name,
    user_number,
    operator,
    transaction_id,
    money_deposited,
    wallet_before_transaction,
    payer_details,
    paypal_date_time,
    transaction_status,
    callback
  ) => {
    const query = `SELECT * FROM users WHERE id=${user_id}`;
    pool.query(query, (err, result) => {
      if (err) {
        callback(err);
        return;
      }
      if (result.length > 0) {
        const query2 = `UPDATE users SET user_wallet=${result[0]?.user_wallet}+${money_deposited} WHERE id=${user_id};`;
        pool.query(query2, (err2, result2) => {
          if (err2) {
            callback(err2);
            return;
          }
          const insertQuery = `
          INSERT INTO transaction_tbl (
            user_id,
            user_number,
            operator,
            transaction_id,
            money_deposited,
            wallet_before_transaction,
            wallet_after_transaction,
            date_time,
            user_name,
            payer_details,
            paypal_date_time,
            transaction_status
          ) VALUES (
            ${user_id},
            '${user_number}',
            '${operator}',
            '${transaction_id}',
            ${money_deposited},
            ${result[0]?.user_wallet},
            ${money_deposited} + ${result[0]?.user_wallet}, -- Perform the addition operation here
            NOW(), 
            '${user_name}',
            '${payer_details}',
            '${paypal_date_time}',
            '${transaction_status}'
          );`;

          pool.query(insertQuery, (err3, result3) => {
            if (err3) {
              callback(err3);
              return;
            }
            callback("", { status: 1, result: result3 });
          });
          //   callback("", result2);
        });
      } else {
        callback("No Users Found!");
      }
    });
  },
};
