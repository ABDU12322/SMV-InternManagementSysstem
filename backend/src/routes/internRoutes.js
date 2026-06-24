const express = require('express');
const internController = require('../controllers/internController');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/', internController.getAllInterns);
router.get('/stats', internController.getStatistics);
router.get('/:id', internController.getInternById);
router.post('/', internController.createIntern);
router.put('/:id', internController.updateIntern);
router.delete('/:id', internController.deleteIntern);
router.post('/:id/attendance', internController.markAttendance);

module.exports = router;
