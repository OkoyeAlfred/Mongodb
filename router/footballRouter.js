const {createTeam,getAllTeam,getPlayerById,updatePlayer,deletePlayer} = require('../controllers/footballController');
const router = require('express').Router();

router.post('/team', createTeam)
router.get('/get', getAllTeam)
router.get('/sub', getPlayerById)
router.patch('/put', updatePlayer)
router.delete('/delete', deletePlayer)

module.exports = router