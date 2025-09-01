
const crypto = require('crypto');

module.exports={
    generateRandomString:()=> {
    return crypto.randomBytes(Math.ceil(2)).toString('hex').slice(0,6);
  }
}
  