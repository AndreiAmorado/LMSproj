const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const enrollmentController = require('../controllers/enrollment.controller');

router.post('/', enrollmentController.createEnrollment);
router.get('/', enrollmentController.getEnrollments);
router.get('/:id', enrollmentController.getEnrollmentById);
router.patch('/:id', enrollmentController.updateEnrollment);
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
