const express = require('express');
const router = express.Router();
const { getAllReports, getReport, createReport, updateReport, findMatches } = require('../controllers/lostfound.controller');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');
const multer = require('multer');
const upload = multer({ dest: 'uploads/lostfound/', limits: { fileSize: 5*1024*1024 } });

router.get('/', getAllReports);
router.get('/:id', getReport);
router.post('/', optionalAuth, upload.single('image'), createReport);
router.put('/:id', authMiddleware, updateReport);
router.get('/:id/matches', findMatches);

module.exports = router;
