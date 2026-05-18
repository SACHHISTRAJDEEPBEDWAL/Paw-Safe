const express = require('express');
const router = express.Router();
const { getAllUsers, getUser, updateUser, deleteUser, getVolunteers } = require('../controllers/user.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

router.get('/volunteers', authMiddleware, getVolunteers);
router.get('/', authMiddleware, authorize('admin'), getAllUsers);
router.get('/:id', authMiddleware, authorize('admin'), getUser);
router.put('/:id', authMiddleware, authorize('admin'), updateUser);
router.delete('/:id', authMiddleware, authorize('admin'), deleteUser);

module.exports = router;
