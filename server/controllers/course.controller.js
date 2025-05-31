const createCourse = async (req, res) => {
  try {
    const role = req.user.role; 

    if (role !== 'instructor') {
      return res.status(403).json({ message: 'Only instructors can create courses.' });
    }

    const { title, description } = req.body;

    const course = new Course({
      title,
      description,
      instructor: user._id
    });

    await course.save();