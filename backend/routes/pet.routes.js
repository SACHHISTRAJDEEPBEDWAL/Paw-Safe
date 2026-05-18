// ========================================
// PET ROUTES
// ========================================
const express = require('express');
const router = express.Router();
const { getAllPets, getPet, createPet, updatePet, deletePet, uploadPetImages, getPetMedicalRecords, addMedicalRecord } = require('../controllers/pet.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const multer = require('multer');

// Local upload fallback
const upload = multer({ dest: 'uploads/pets/', limits: { fileSize: 5*1024*1024 }, fileFilter: (req, file, cb) => { ['image/jpeg','image/png','image/webp'].includes(file.mimetype) ? cb(null, true) : cb(new Error('Invalid file type')); } });

router.get('/', getAllPets);
router.get('/:id', getPet);
router.post('/', authMiddleware, authorize('admin','employee'), upload.array('images', 5), createPet);
router.put('/:id', authMiddleware, authorize('admin','employee'), updatePet);
router.delete('/:id', authMiddleware, authorize('admin'), deletePet);
router.post('/:id/images', authMiddleware, authorize('admin','employee'), upload.array('images', 5), uploadPetImages);
router.get('/:id/medical', authMiddleware, getPetMedicalRecords);
router.post('/:id/medical', authMiddleware, authorize('admin','employee'), addMedicalRecord);

module.exports = router;
