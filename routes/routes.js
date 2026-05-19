const jwt = require("jsonwebtoken");
var express = require("express");
var router = express.Router();
var db = require("../utils/connection");
var blockchaindb = require("../utils/blockchaindbconnection");
const { validateRequest } = require("../middlewares/validate-request");
var miner = require("../controllers/miner");
import authentication from "../middlewares/authentication"
const decryption = require('../middlewares/decryption');
const { getkMinerCategoryValidation, getEmailMessagesForMinerRegistrationValidations, sendEmailForMinerRegistrationValidations, updateMintSessionValidationValidations } = require("../validations/minerValidations");





//  ==================================== Miner Route ======================================
router.get("/v1/nucoin/miner/get-miner-category", authentication, getkMinerCategoryValidation(), validateRequest, miner.getMinerCategory.bind(this, blockchaindb))
router.get("/v1/nucoin/miner/get-user-to-check-miner-fees-status", authentication, miner.getUserToCheckMinerFeesStatus.bind(this, db));
router.get("/v1/nucoin/miner/get-email-messages-for-miner-registration", authentication, getEmailMessagesForMinerRegistrationValidations(), validateRequest, miner.getEmailMessagesForMinerRegistration.bind(this, db));
router.post("/v1/nucoin/miner/send-email-for-miner-registration", authentication, decryption, sendEmailForMinerRegistrationValidations(), validateRequest, miner.sendEmailForMinerRegistration.bind(this, db));
router.post(
  "/v1/nucoin/miner/book-miner-slot-v1",
  authentication,
  decryption,
  miner.bookMinerSlotV1.bind(this, db, blockchaindb)
);
router.post(
  "/v1/nucoin/miner/rollback-miner-slot",
  authentication,
  decryption,
  miner.rollbackMinerSlot.bind(this, db, blockchaindb)
);

router.post(
  "/v1/nucoin/miner/update-mint-session",
  authentication,
  decryption,
  updateMintSessionValidationValidations(),
  validateRequest,
  miner.updateMintSession.bind(this, blockchaindb)
);










router.post("*", function (req, res) {
  return res.status(200).json({
    code: 404,
    data: null,
    msg: "Invalid Request {URL Not Found}",
  });
});


module.exports.routes = router;
