const express = require("express");
const userRegisterController = require("../controllers/auth.controller");
const userLoginController = require("../controllers/auth.controller");
const authControler = require("../controllers/auth.controller");

const router = express.Router();

/* @route POST /api/auth/register
   @desc Register a new user
   @access Public
*/
router.post("/register", authControler.userRegisterController);

/* @route POST /api/auth/login
   @desc Login a user
   @access Public
*/

router.post("/login", authControler.userLoginController);

module.exports = router;
