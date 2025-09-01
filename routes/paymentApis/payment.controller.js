const { addMoneyWalletService ,userWalletInfoService} = require("./payment.service");

module.exports = {
  userWalletInfo: async (req, res) => {
    const { user_id } = req.body;
    userWalletInfoService(user_id, (err, result) => {
      if (err) {
        res.status(400).json({ message: err });
        return;
      }
      res.status(200).json({ result });
    });
  },
  addMoneyWallet: async (req, res) => {
    const {
      user_id,
      user_name,
      user_number,
      operator,
      transaction_id,
      money_deposited,
      wallet_before_transaction,
      payer_details,
      paypal_date_time,
      transaction_status
    } = req.body;
    addMoneyWalletService(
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
      (err, result) => {
        if (err) {
          res.status(400).json({ message: err });
          return;
        }
        res.status(200).json({ result });
      }
    );
  },
};
