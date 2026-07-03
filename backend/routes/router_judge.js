const express = require('express')
const router = express.Router()
const {isjudge} = require('../middleware/auth')
const ctrl = require('../controller/controller_judge')

router.get('/candidate',isjudge,ctrl.getcandidate)
router.get('/submissions',isjudge,ctrl.getsubmission)
router.put('/submission/start',isjudge,ctrl.sessionstart)
router.put('/submission/close',isjudge,ctrl.sessionend)
router.post(`/submission/:id/recheck`,isjudge,ctrl.recheck)
router.put(`/submission/:candidate_id/`,isjudge,ctrl.confirm)

module.exports = router;