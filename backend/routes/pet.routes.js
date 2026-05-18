// ========================================
// PET ROUTES
// ========================================
const express = require('express');
const router = express.Router();
const { getAllPets, getPet, createPet, updatePet, deletePet, uploadPetImages, getPetMedicalRecords, addMedicalRecord, expressInterest } = require('../controllers/pet.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const multer = require('multer');

const { uploadPetImages: upload } = require('../config/cloudinary');

router.get('/', getAllPets);
router.get('/:id', getPet);
router.post('/:id/interest', expressInterest); // Public route for clicking heart
router.post('/', authMiddleware, authorize('admin','employee'), upload.array('images', 5), createPet);
router.put('/:id', authMiddleware, authorize('admin','employee'), updatePet);
router.delete('/:id', authMiddleware, authorize('admin'), deletePet);
router.post('/:id/images', authMiddleware, authorize('admin','employee'), upload.array('images', 5), uploadPetImages);
router.get('/:id/medical', authMiddleware, getPetMedicalRecords);
router.post('/:id/medical', authMiddleware, authorize('admin','employee'), addMedicalRecord);

module.exports = router;
