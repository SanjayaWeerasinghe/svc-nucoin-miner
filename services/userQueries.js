const config = require('../config')

module.exports = {

    getUserByUsername: "SELECT * FROM users where user_name = ?",
    callToBookingStoredProcedure: "call book_miner_slot(? , ? , ?)",
    callToBookingStoredProcedureV1: "call book_miner_slot_v1(? , ? , ?, @booking_id); select @booking_id as booking_id;",
    rollbackMinerBookingStoredProcedure: "call rollback_book_miner_slot_v1(?)",

};
