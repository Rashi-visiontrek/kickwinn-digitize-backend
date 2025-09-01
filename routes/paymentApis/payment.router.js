const express = require("express");
const { addMoneyWallet,userWalletInfo } = require("./payment.controller");
const router = express.Router();

router.route("/user/wallet/info").post(userWalletInfo);
router.route("/add/money/wallet").post(addMoneyWallet);

module.exports = router;
