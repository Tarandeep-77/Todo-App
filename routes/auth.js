const { Router } = require("express");
const router = Router();
const path = require("path");
const controllers = require("../controllers/auth");

router.get("/", (req, res) => {
    // console.log();
    // res.sendFile(path.join(__dirname, "../views/signin.html"));
    res.render("signin");
});
router.get("/signup", (req, res) => {
    // res.sendFile(path.join(__dirname, "../views/signup.html"));
    res.render("signup");
});
router.get("/signin", (req, res) => {
    // res.sendFile(path.join(__dirname, "../views/signin.html"))
    res.render("signin");
});

router.post("/signup", controllers.handleSignUp);
router.post("/signin", controllers.handleSignIn);

module.exports = router;