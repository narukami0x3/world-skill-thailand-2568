const express = require('express')
const router = express.Router()
const ctrl = require('../controller/controller_auth')

router.post('/login',ctrl.check)

module.exports = router;