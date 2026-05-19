const moment = require('moment');
const dotenv = require("dotenv");
const environment = process.env.NODE_ENV || "production";
if(environment != 'k8s') dotenv.config({ path: `${environment}.env` });
const isDevEnv = environment === "development";

module.exports = {
  admin: "luay.mohsen@spectroblock.com",
  admin1: "hussfaraj@hotmail.com",
  admin2: "hamxayaxin@gmail.com",
  admins: ["luay.mohsen@spectroblock.com", "admin@nucoin.com.au"],
  //admins: ["fahadhali329@gmail.com", "fahadaziz307@yahoo.com"],
  adminTokenSecretKey: process.env.ADMIN_TOKEN_SECRET_KEY,
  otherAdminTokenSecretKey: process.env.OTHER_ADMIN_TOKEN_SECRET_KEY,
  otherAdminToken2SecretKey: process.env.OTHER_ADMIN_TOKEN_2_SECRET_KEY,
  PORT: 8000,
  JWT_SECRET_KEY: "6dqw7dydyw7ewyuw",
  SESSION_EXPIRES_IN: "1d", // Session will expire after 1 day of creation
  mysqlHost: process.env.DB_HOST,
  mysqlBlockchainDbHost: process.env.BLOCKCHAIN_DB_HOST,
  otpExpireTime: 80,
  // customer db connection
  user: process.env.CUSTOMER_DB_USER,
  password: process.env.CUSTOMER_DB_PASSWORD,
  database: process.env.CUSTOMER_DB_DATABASE_NAME,
  backend_url: process.env.BACKEND_URL,
  //backend_url: "http://localhost:8000",
  //kyc db connection
  blockchainUser: process.env.BLOCKCHAIN_DB_USER,
  blockchainDatabase: process.env.BLOCKCHAIN_DB_DATABASE_NAME,
  blockchainDatabasePassword: process.env.BLOCKCHAIN_DB_PASSWORD,

  mysqlPort: 3306,






  otp: {
    // service: 'aws',
    // user: 'AKIAYBE3ZIVGTHUK546A',
    // pass: 'BCJ95BvV33Dmvcmiy+CLWIurWvfqacd1voXBlAgbfn0/',
    port: 587,
    user: "welcome@nucoin.com.au",
    pass: process.env.WEL_NUC_SMTP_PWD,
    subject: "Account Activation - NuCoin",
    // host: 'email-smtp.ap-southeast-2.amazonaws.com',
    // host: "cp-wc63.per01.ds.network",
    host: "SMTP.office365.com",

    registerWallet: "Wallet Registration Request",
    walletRegistration: 'Customer Wallet Registration',
    userRegistration: 'Wallet Registration',

    transferCoin: "Coin Received - ",
    receiveCoin: "Coin Received ",
    mailgun_api_key: process.env.MAILGUN_API_KEY,
    mailgun_domian: process.env.MAILGUN_API_DOMAIN,


    template: {

      emailForMinerRegistration: (
        first_name,
        last_name,
        mobile_number,
        email,
        username,
        wallet_name,
        wallet_address,
        wallet_balance,
        purpose,
        emailLink
      ) => {

        return `  First Name is: <b>${first_name}</b><br>
                  Last Name is: <b>${last_name}</b><br>
                  Mobile Number is: <b>${mobile_number}</b><br>
                  Email is: <b>${email}</b><br>
                  Username is: <b>${username}</b><br>
                  Wallet Name is: <b>${wallet_name}</b><br>
                  Wallet Address is: <b>${wallet_address}</b><br>
                  Wallet Balance is: <b>${wallet_balance}</b><br>
                  Email Purpose is: <b>${purpose}</b><br>
                ${emailLink}
                 <br><br><br>

                Regards, <br> <br>

                Nucoin Admin Team
                `;
      },


      emailForMinerRegistrationSuccessToUser: (
        first_name,
        last_name,
        mobile_number,
        username,
        wallet_address,
        wallet_balance

      ) => {

        return `
        Hi, welcome to Nucoin , according to the below details, this email now confirms that you can proceed to register your wallet to become a miner, thank you.<br><br>


                 First Name is: <b>${first_name}</b><br>
                  Last Name is: <b>${last_name}</b><br>
                  Mobile Number is: <b>${mobile_number}</b><br>
                  Username is: <b>${username}</b><br>
                  Wallet Address is: <b>${wallet_address}</b><br>
                  Wallet Balance is: <b>${wallet_balance}</b><br>
                  Miner Fees Status: <b>Fees Received</b>
                 <br><br><br>

                Regards, <br> <br>

                Nucoin Admin Team
                `;
      },


      emailForMinerRegistrationSuccessToAdmin: (
        first_name,
        last_name,
        mobile_number,
        username,
        wallet_address,
        wallet_balance,
        email

      ) => {

        return `
      
First Name is: <b>${first_name}</b><br>
                  Last Name is: <b>${last_name}</b><br>
                  Mobile Number is: <b>${mobile_number}</b><br>
                  Email is: <b>${email}</b><br>
                  Username is: <b>${username}</b><br>
                  Wallet Address is: <b>${wallet_address}</b><br>
                  Wallet Balance is: <b>${wallet_balance}</b><br>
                  Miner Fees Status: <b>Fees Received</b>
                 <br><br><br>

                Regards, <br> <br>

                Nucoin Admin Team
                `;
      },






    },
  },
};
