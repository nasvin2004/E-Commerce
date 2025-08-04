const express = require('express');
const router = express.Router();
const { register, login } = require('../controller/user');


router.post('/signup', register);
router.post('/signin',login);

module.exports = router;
