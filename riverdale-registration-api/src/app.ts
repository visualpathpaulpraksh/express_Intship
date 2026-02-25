import express from 'express';
import { InMemoryCourseRepository } from './repositories/InMemoryCourseRepository';
import { FileCourseRepository } from './repositories/FileCourseRepository';
import { CourseService } from './services/CourseService';

const app = express();
app.use(express.json());

// Choose repository implementation (swap easily!)
// const courseRepo = new InMemoryCourseRepository();
const courseRepo = new FileCourseRepository();
const courseService = new CourseService(courseRepo);

app.get('/', (req, res) => {
  res.send('Welcome to Riverdale University Registration System');
});

app.get('/courses', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/courses/:id/enroll', async (req, res) => {
  try {
    const result = await courseService.enroll(req.params.id, req.body.studentId);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/students/:id/courses', async (req, res) => {
  try {
    const courses = await courseService.getStudentCourses(req.params.id);
    res.json(courses);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/courses/:id', async (req, res) => {
  try {
    const result = await courseService.deleteCourse(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

const port = 3000;
app.listen(port, () => {
  console.log(`Registration system running at http://localhost:${port}`);
});
