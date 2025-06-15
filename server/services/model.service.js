// server/services/enrollment.service.js
module.exports.createEnrollmentService = () => {
  return {
    async createEnrollment(enrollmentData) {
      try {
        const enrollment = await Enrollment.create(enrollmentData);
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getEnrollments() {
      try {
        const enrollments = await Enrollment.find().populate('student course');
        return enrollments;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getEnrollmentById(id) {
      try {
        const enrollment = await Enrollment.findById(id).populate('student course');
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async updateEnrollment(id, enrollmentData) {
      try {
        const enrollment = await Enrollment.findByIdAndUpdate(id, enrollmentData, { new: true });
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async deleteEnrollment(id) {
      try {
        const enrollment = await Enrollment.findByIdAndRemove(id);
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    }
  };
};// server/services/enrollment.service.js
module.exports.createEnrollmentService = () => {
  return {
    async createEnrollment(enrollmentData) {
      try {
        const enrollment = await Enrollment.create(enrollmentData);
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getEnrollments() {
      try {
        const enrollments = await Enrollment.find().populate('student course');
        return enrollments;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getEnrollmentById(id) {
      try {
        const enrollment = await Enrollment.findById(id).populate('student course');
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async updateEnrollment(id, enrollmentData) {
      try {
        const enrollment = await Enrollment.findByIdAndUpdate(id, enrollmentData, { new: true });
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async deleteEnrollment(id) {
      try {
        const enrollment = await Enrollment.findByIdAndRemove(id);
        if (!enrollment) {
          throw new Error('Enrollment not found');
        }
        return enrollment;
      } catch (err) {
        throw new Error(err.message);
      }
    }
  };
};