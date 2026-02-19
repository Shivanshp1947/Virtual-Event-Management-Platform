const express = require('express');
const { login, signup, } = require('../controllers/AuthController');
const router = express.Router();

router.post("/login",login)
router.post("/signup",signup)


module.exports = router;