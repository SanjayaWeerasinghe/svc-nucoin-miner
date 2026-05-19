const { fetchUserAgainstToken } = require('../dbMethod/miner');
const { isValidJWT } = require('../utils/utils');

module.exports = async (req, res, next) => {
    try {

        const { authorization } = req.headers;
        

        if (!authorization) return res.status(403).send();
        const decoded = isValidJWT(authorization);
        

        if (!decoded) return res.status(403).send();

        const user = await fetchUserAgainstToken(decoded.username);
       


        if (!user) return res.status(403).send();
        req.user = user;


        next();

    } catch (e) {
        console.log("error", e)
        return res.status(403).send(e.message);
    }
}