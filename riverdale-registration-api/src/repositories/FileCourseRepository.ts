import { ICourseRepository } from './interfaces/ICourseRepository';
import { Course } from '../models/Course';
import * as fs from 'fs/promises';
import * as path from 'path';

export class FileCourseRepository implements ICourseRepository {
  private filePath: string;

  constructor(filePath: string = './data/courses.json') {
    this.filePath = filePath;
    this.ensureFileExists();
  }

  private async ensureFileExists(): Promise<void> {
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await fs.writeFile(this.filePath, JSON.stringify([]));
    }
  }

  private async readCourses(): Promise<Course[]> {
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  private async writeCourses(courses: Course[]): Promise<void> {
    await fs.writeFile(this.filePath, JSON.stringify(courses, null, 2));
  }

  async findAll(): Promise<Course[]> {
    return this.readCourses();
  }

  async findById(id: string): Promise<Course | null> {
    const courses = await this.readCourses();
    return courses.find(course => course.id === id) || null;
  }

  async save(course: Course): Promise<void> {
    const courses = await this.readCourses();
    const idx = courses.findIndex(c => c.id === course.id);
    if (idx >= 0) {
      courses[idx] = course;
    } else {
      courses.push(course);
    }
    await this.writeCourses(courses);
  }

  async enrollStudent(courseId: string, studentId: string): Promise<void> {
    const course = await this.findById(courseId);
    if (course && !course.students.includes(studentId)) {
      course.students.push(studentId);
      await this.save(course);
    }
  }

  async findByStudentId(studentId: string): Promise<Course[]> {
    const courses = await this.readCourses();
    return courses.filter(course => course.students.includes(studentId));
  }

  async delete(courseId: string): Promise<void> {
    const courses = await this.readCourses();
    const filtered = courses.filter(c => c.id !== courseId);
    await this.writeCourses(filtered);
  }
}
