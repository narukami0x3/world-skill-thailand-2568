const express = require('express')
const router = express.Router()
const ctrl = require('../controller/controller_auth')

router.post('/login',ctrl.login)
router.post('/logout',ctrl.logout)

module.exports = router;