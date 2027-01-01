const { getuid } = require('./auth.js');


async function middle1(req, res, next) {
    const sessionid = req.cookies.sessionid;

    const user = getuid(sessionid);

    if (!user) {
        return res.redirect('/users/login');
    }

    req.user = user;
    next();
}

module.exports = middle1;
