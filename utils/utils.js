import config from "../config"
const jwt = require('jsonwebtoken');

exports.getMinerFeesStatusString = (minerFeesInteger) => {
  switch (minerFeesInteger) {
    case 0:
      return 'Fees not received';

    case 1:
      return 'Fees received'

    case 2:
      return 'Fees exempted'

    default:
      return 'Fees not received'
  }
}

const isValidJWT = function (token) {
  console.log("token in confir", token,)

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET_KEY, {
      json: true
    });
    return decoded;
  } catch (e) {
    return false;
  }

}

module.exports = {
  isValidJWT: isValidJWT
}