const express = require("express");
const {registerUser,loginUser,currentUser} = require("../controller/userController")
const router = express.Router();
const validatetoken = require("../middleware/validTokenhandler")
router.post("/register",registerUser)

router.post("/login",loginUser)

router.get("/current",validatetoken,currentUser)

module.exports = router;