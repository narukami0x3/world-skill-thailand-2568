const express = require('express')
const router = express.Router()
const {iscandidate} = require('../middleware/auth')
const ctrl = require('../controller/controller_candidate')

router.get('/config',iscandidate,ctrl.getconfig)
router.get('/tasks',iscandidate,ctrl.gettask)
router.post('/my-submission',iscandidate,ctrl.createsubmission)
router.put('/my-submission',iscandidate,ctrl.updatesubmission)
router.get('/my-submission',iscandidate,ctrl.getmysubmission)
router.get('/my-result',iscandidate,ctrl.getresult)

module.exports = router;    