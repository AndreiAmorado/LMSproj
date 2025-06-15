const { createEnrollmentService } = require('../services/enrollment.service');
const Enrollment = require('../models/Enrollment');
const enrollmentService = createEnrollmentService();

module.exports.createEnrollment = async (req, res) => {
  try {
    const enrollment = await enrollmentService.createEnrollment(req.body);
    res.json(enrollment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.getEnrollments = async (req, res) => {
  try {
    const enrollments = await enrollmentService.getEnrollments();
    res.json(enrollments);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.getEnrollmentById = async (req, res) => {
  try {
    const id = req.params.id;
    const enrollment = await enrollmentService.getEnrollmentById(id);
    res.json(enrollment);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

module.exports.updateEnrollment = async (req, res) => {
  try {
    const id = req.params.id;
    const enrollment = await enrollmentService.updateEnrollment(id, req.body);
    res.json(enrollment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.deleteEnrollment = async (req, res) => {
  try {
    const id = req.params.id;
    await enrollmentService.deleteEnrollment(id);
    res.json({ message: 'Enrollment deleted' });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};