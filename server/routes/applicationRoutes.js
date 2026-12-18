const express = require('express');
const {
  createApplication,
  getApplications,
  getApplicationStats,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');
const {
  validateObjectId,
  validateApplicationInput,
} = require('../middleware/validateApplication');

const router = express.Router();

// Note: /stats must be registered before /:id so Express doesn't treat "stats" as an ID.
router.get('/stats', getApplicationStats);

router
  .route('/')
  .get(getApplications)
  .post(validateApplicationInput, createApplication);

router
  .route('/:id')
  .get(validateObjectId, getApplicationById)
  .put(validateObjectId, validateApplicationInput, updateApplication)
  .delete(validateObjectId, deleteApplication);

module.exports = router;
