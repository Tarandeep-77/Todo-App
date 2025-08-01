const isAuthenticated = (req, res, next) => {
    if (!req.session.email) {
        return res.redirect("/signin"); // Redirect to the sign-in page if useris not aunthenticated
    }
    next(); //move to the next middleware or route if authenticated
};

module.exports = isAuthenticated;