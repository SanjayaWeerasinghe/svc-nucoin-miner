import constant from "../constants/constant";
var db = require("../utils/connection");

async function fetchUserAgainstToken(username) {

    return new Promise(function (resolve, reject) {
        db.query(
            `select user_name AS username from ${constant.tableName.users} where user_name = "${username}" `,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in fetchUserAgainstToken", error)
                    reject(error);
                    return;
                }
                resolve(result.length > 0 ? result[0] : null);
            }
        );
    });
}


async function getMinerCategory(kycdb, address) {

    return new Promise(function (resolve, reject) {
        kycdb.query(
            `select * from platform_miner where account_id = "${address}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("error in getWalletMinerStatus", error);
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function getUserToCheckMinerFeesStatus(db, username) {
    return new Promise(function (resolve, reject) {
        db.query(
            `select miner_fees_received from users where user_name = "${username}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in getUserToCheckMinerFeesStatus", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}


async function updateMintSession(db, date, accountID) {


    return new Promise(function (resolve, reject) {
        db.query(
            `UPDATE ${constant.tableName.customer_wallet} set last_mint_session="${date}" where account_id="${accountID}" AND mintable_wallet="${1}"`,

            function (error, result, fields) {
                if (error) {
                    console.log("Error in updateMintSession", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}




export async function updateMinerFeesReceivedStatus(db, username, date) {


    return new Promise(function (resolve, reject) {
        db.query(`UPDATE users SET miner_fees_received = '${1}',fees_received_date='${date}' WHERE user_name = '${username}' `, function (error, result, fields) {
            if (error) {
                console.log("Error in updateMinerFeesReceivedStatus", error)
                reject(error)
                return
            }
            resolve(result)
        })
    })
}




async function minerRegistration(db, username, walletAddress, category, usiLimit, localTime, createTime) {
    return new Promise(function (resolve, reject) {
        db.query(
            `INSERT INTO ${constant.tableName.platform_miner} (user_name, account_id, category, usi_limit, c_local_time, create_time,miner_account_status) VALUES (
                '${username}','${walletAddress}' ,'${category}', 
                '${usiLimit}', '${localTime}', '${createTime}','ACTIVE'
              

            )`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in minerRegistration", error)

                    resolve(error.sqlMessage);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function deleteMintableWallet(db, username, walletAddress) {
    console.log("mint",username, walletAddress)

    return new Promise(function (resolve, reject) {
        db.query(
            `delete from ${constant.tableName.platform_miner} where user_name = "${username}" AND account_id="${walletAddress}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in deleteMintableWallet", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function getEmailMessages(db, usedBy, category) {

    return new Promise(function (resolve, reject) {
        db.query(
            `select * from email_message where used_by = "${usedBy}" AND message_category="${category}" `,
            function (error, result, fields) {

                if (error) {
                    console.log("error is", getEmailMessages);
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function getInformationByUniqueId(db, tableName, key, value) {
    return new Promise(function (resolve, reject) {
        db.query(
            `select * from ${tableName} where ${key} = "${value}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in getInformationByUniqueId", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function getPlatformEmail(db, category) {

    return new Promise(function (resolve, reject) {
        db.query(
            `select email,email_subject from email_recipients where email_category in ('${category}') and status = 'ACTIVE' AND platform_source = 'NUCOIN'`,
            function (error, result, fields) {
                if (error) {
                    console.log("error", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

async function addMintableWallet(db, walletAddress, category) {
    console.log("i am reached", walletAddress, category)
    let value = 1
    if (category === "GOLD") {
        value = 2

    }
    else if (category = "SILVER") {
        value = 1

    }
    console.log("value", value)
    return new Promise(function (resolve, reject) {
        db.query(
            `UPDATE ${constant.tableName.customer_wallet} set mintable_wallet="${value}" where account_id="${walletAddress}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in updatePasswordByID", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}


async function upldateMintableOnWalletRegisterRollback(db, walletAddress) {
    console.log("walletAddress",walletAddress)

    return new Promise(function (resolve, reject) {
        db.query(
            `UPDATE ${constant.tableName.customer_wallet} set mintable_wallet="${0}" where account_id="${walletAddress}"`,
            function (error, result, fields) {
                if (error) {
                    console.log("Error in upldateMintableOnWalletRegisterRollback", error)
                    reject(error);
                    return;
                }
                resolve(result);
            }
        );
    });
}

module.exports = {
    getMinerCategory: getMinerCategory,
    getUserToCheckMinerFeesStatus: getUserToCheckMinerFeesStatus,
    updateMinerFeesReceivedStatus: updateMinerFeesReceivedStatus,
    updateMintSession: updateMintSession,
    minerRegistration: minerRegistration,
    deleteMintableWallet: deleteMintableWallet,
    fetchUserAgainstToken: fetchUserAgainstToken,
    getEmailMessages: getEmailMessages,
    getInformationByUniqueId: getInformationByUniqueId,
    getPlatformEmail: getPlatformEmail,
    addMintableWallet: addMintableWallet,
    upldateMintableOnWalletRegisterRollback: upldateMintableOnWalletRegisterRollback



};