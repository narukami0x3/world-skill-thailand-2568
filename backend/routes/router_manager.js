const express = require('express')
const router = express.Router()
const {ismanager} = require('../middleware/auth')
const ctrl = require('../controller/controller_manager')

router.get('/statstics/summary',ctrl.summary)

module.exports = router;