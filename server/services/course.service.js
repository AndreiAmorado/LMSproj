module.exports.createCourseService = (Course) => {
  return {
    async createCourse(courseData) {
      try {
        const course = new Course(courseData);
        await course.save();
        return course;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getCourses() {
      try {
        const courses = await Course.find().populate('instructor', '-password').populate('enrolledStudents', '-password');
        return courses;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async getCourseById(id) {
      try {
        const course = await Course.findById(id).populate('instructor', '-password').populate('enrolledStudents', '-password');
        if (!course) {
          throw new Error('Course not found');
        }
        return course;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async updateCourse(id, courseData) {
      try {
        const course = await Course.findByIdAndUpdate(id, courseData, { new: true });
        if (!course) {
          throw new Error('Course not found');
        }
        return course;
      } catch (err) {
        throw new Error(err.message);
      }
    },

    async deleteCourse(id) {
      try {
        const course = await Course.findByIdAndDelete(id);
        if (!course) {
          throw new Error('Course not found');
        }
        return course;
      } catch (err) {
        throw new Error(err.message);
      }
    }
  };
};