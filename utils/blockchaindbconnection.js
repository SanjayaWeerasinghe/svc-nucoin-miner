const mysql = require("mysql");
const config = require('../config')
try {

    var blockchaindbconnection = mysql.createConnection({
        host: config.mysqlBlockchainDbHost,
        user: config.blockchainUser,
        password: config.blockchainDatabasePassword,
        database: config.blockchainDatabase,
        port: config.mysqlPort,
        ssl : true,
        multipleStatements: true,
    });
    blockchaindbconnection.connect(function (err) {
        if (!err) {
            console.log("Blockchain Database is connected ...");
        } else {
            console.log("Error connecting in Blockchain database ...");
            throw err;
        }
    });

} catch (e) {
    console.log("Error connecting in Blockchain database ...", e);
}

module.exports = blockchaindbconnection;