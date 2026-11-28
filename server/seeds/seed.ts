import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { createClient } from 'redis';
import configKeys from '../src/config';
import Admin from '../src/frameworks/database/mongodb/models/admin';
import Category from '../src/frameworks/database/mongodb/models/category';
import Instructor from '../src/frameworks/database/mongodb/models/instructor';
import Students from '../src/frameworks/database/mongodb/models/student';
import Course from '../src/frameworks/database/mongodb/models/course';
import Lessons from '../src/frameworks/database/mongodb/models/lessons';
import Quiz from '../src/frameworks/database/mongodb/models/quiz';
import Discussions from '../src/frameworks/database/mongodb/models/discussions';
import Payment from '../src/frameworks/database/mongodb/models/payment';
import Contact from '../src/frameworks/database/mongodb/models/contact';
import RefreshToken from '../src/frameworks/database/mongodb/models/token';

const SAMPLE_PDF_URL =
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

const daysAgo = (days: number) =>
  new Date(Date.now() - days * 24 * 60 * 60 * 1000);

function loadFixture<T>(fileName: string): T {
  const filePath = path.join(__dirname, 'data', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

async function seed() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to run destructive local seed script in production.');
  }

  const mongoUrl = configKeys.DB_CLUSTER_URL || configKeys.MONGO_DB_URL;
  if (!mongoUrl) {
    throw new Error('Missing DB_CLUSTER_URL or DATABASE in server/.env');
  }

  const categorySpecs = loadFixture<any[]>('categories.json');
  const instructorSpecs = loadFixture<any[]>('instructors.json');
  const studentSpecs = loadFixture<any[]>('students.json');
  const courseSpecs = loadFixture<any[]>('courses.json');
  const contactSpecs = loadFixture<any[]>('contacts.json');

  console.log(`Connecting to MongoDB (${configKeys.DB_NAME || 'TutorTrek'})...`);
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUrl, { dbName: configKeys.DB_NAME || 'TutorTrek' });

  console.log('Clearing existing collections...');
  await Promise.all([
    Admin.deleteMany({}),
    Category.deleteMany({}),
    Instructor.deleteMany({}),
    Students.deleteMany({}),
    Course.deleteMany({}),
    Lessons.deleteMany({}),
    Quiz.deleteMany({}),
    Discussions.deleteMany({}),
    Payment.deleteMany({}),
    Contact.deleteMany({}),
    RefreshToken.deleteMany({}),
  ]);

  const [studentPasswordHash, instructorPasswordHash, adminPasswordHash] =
    await Promise.all([
      bcrypt.hash('Password@123', 10),
      bcrypt.hash('Password@123', 10),
      bcrypt.hash('Admin@123', 10),
    ]);

  await Admin.create({
    email: 'admin@tutortrek.com',
    password: adminPasswordHash,
  });

  const categoryDocs = await Category.insertMany(
    categorySpecs.map((c) => ({
      name: c.name,
      description: c.description,
      createdAt: daysAgo(c.daysAgo),
    }))
  );

  const instructors = await Instructor.insertMany(
    instructorSpecs.map((i) => ({
      firstName: i.firstName,
      lastName: i.lastName,
      email: i.email,
      mobile: i.mobile,
      qualification: i.qualification,
      subjects: i.subjects,
      experience: i.experience,
      skills: i.skills,
      about: i.about,
      password: instructorPasswordHash,
      isVerified: i.isVerified,
      isBlocked: i.isBlocked,
      blockedReason: i.blockedReason || '',
      dateJoined: daysAgo(i.days),
      profilePic: {
        name: `${i.firstName.toLowerCase()}.jpg`,
        key: i.photo,
        url: i.photo,
      },
      profileUrl: i.photo,
      certificates: [{ name: i.cert, url: SAMPLE_PDF_URL, key: SAMPLE_PDF_URL }],
    }))
  );

  const students = await Students.insertMany(
    studentSpecs.map((st) => ({
      firstName: st.firstName,
      lastName: st.lastName,
      email: st.email,
      mobile: st.mobile,
      password: studentPasswordHash,
      interests: st.interests,
      isBlocked: Boolean(st.isBlocked),
      blockedReason: st.blockedReason || '',
      dateJoined: daysAgo(st.days),
      profilePic: {
        name: `${st.firstName.toLowerCase()}.jpg`,
        key: st.photo,
        url: st.photo,
      },
    }))
  );

  const courses = await Course.insertMany(
    courseSpecs.map((c) => {
      const instructor = instructors[c.instructorIndex];
      const enrolledIds = Array.from(
        new Set((c.enrolledIndices as number[]).map((idx) => students[idx]._id))
      );
      return {
        title: c.title,
        instructorId: instructor._id,
        duration: c.duration,
        category: c.category,
        level: c.level,
        tags: c.tags,
        price: c.price,
        isPaid: c.isPaid,
        about: c.about,
        description: c.description,
        syllabus: c.syllabus,
        requirements: c.requirements,
        thumbnail: { name: 'thumbnail.jpg', key: c.thumb, url: c.thumb },
        thumbnailUrl: c.thumb,
        guidelines: {
          name: 'course-guidelines.pdf',
          key: SAMPLE_PDF_URL,
          url: SAMPLE_PDF_URL,
        },
        guidelinesUrl: SAMPLE_PDF_URL,
        introduction: { name: 'intro.mp4', key: 'sample-video-1' },
        coursesEnrolled: enrolledIds,
        rating: c.rating,
        isVerified: true,
        completionStatus: 100,
        createdAt: daysAgo(c.days),
      };
    })
  );

  const instructorCourseMap = new Map<string, mongoose.Types.ObjectId[]>();
  const studentCourseMap = new Map<string, mongoose.Types.ObjectId[]>();

  for (const c of courses) {
    const instKey = c.instructorId.toString();
    instructorCourseMap.set(instKey, [
      ...(instructorCourseMap.get(instKey) || []),
      c._id,
    ]);
    for (const sid of c.coursesEnrolled) {
      const sKey = sid.toString();
      studentCourseMap.set(sKey, [...(studentCourseMap.get(sKey) || []), c._id]);
    }
  }

  await Promise.all([
    ...Array.from(instructorCourseMap.entries()).map(([id, courseIds]) =>
      Instructor.findByIdAndUpdate(id, { coursesCreated: courseIds })
    ),
    ...Array.from(studentCourseMap.entries()).map(([id, courseIds]) =>
      Students.findByIdAndUpdate(id, { coursesEnrolled: courseIds })
    ),
  ]);

  const videoKeys = [
    'sample-video-1',
    'sample-video-2',
    'sample-video-3',
    'sample-video-4',
  ];
  const lessonPayloads: any[] = [];
  const lessonCountsPerCourse: number[] = [];

  courseSpecs.forEach((spec, cIdx) => {
    const course = courses[cIdx];
    lessonCountsPerCourse.push(spec.lessons.length);
    spec.lessons.forEach((lessonSpec: any, lIdx: number) => {
      lessonPayloads.push({
        title: lessonSpec.title,
        description: lessonSpec.description,
        about: lessonSpec.about,
        contents: lessonSpec.contents,
        duration: lessonSpec.duration,
        instructorId: course.instructorId,
        courseId: course._id,
        media: [
          {
            name: 'lessonVideo',
            key: videoKeys[(cIdx + lIdx) % videoKeys.length],
          },
          { name: 'materialFile', key: SAMPLE_PDF_URL },
        ],
        createdAt: daysAgo(Math.max(1, spec.days - lIdx)),
      });
    });
  });

  const lessons = await Lessons.insertMany(lessonPayloads);

  const courseLessonOffset: number[] = [];
  let runningOffset = 0;
  for (const count of lessonCountsPerCourse) {
    courseLessonOffset.push(runningOffset);
    runningOffset += count;
  }

  const quizPayloads: any[] = [];
  courseSpecs.forEach((spec, cIdx) => {
    const course = courses[cIdx];
    const baseOffset = courseLessonOffset[cIdx];
    spec.quizzes.forEach((qSpec: any) => {
      const targetLesson = lessons[baseOffset + qSpec.lessonIndex];
      if (!targetLesson) return;
      quizPayloads.push({
        courseId: course._id,
        lessonId: targetLesson._id,
        questions: qSpec.questions,
      });
    });
  });
  await Quiz.insertMany(quizPayloads);

  const discussionPayloads: any[] = [];
  courseSpecs.forEach((spec, cIdx) => {
    const baseOffset = courseLessonOffset[cIdx];
    spec.discussions.forEach((dSpec: any) => {
      const targetLesson = lessons[baseOffset + dSpec.lessonIndex];
      if (!targetLesson) return;
      discussionPayloads.push({
        studentId: students[dSpec.studentIndex]._id,
        lessonId: targetLesson._id,
        message: dSpec.message,
        replies: dSpec.replies.map((r: any) => ({
          studentId: students[r.studentIndex]._id,
          message: r.message,
          createdAt: daysAgo(r.daysAgo),
          updatedAt: daysAgo(r.daysAgo),
        })),
        createdAt: daysAgo(dSpec.daysAgo),
        updatedAt: daysAgo(dSpec.daysAgo),
      });
    });
  });
  await Discussions.insertMany(discussionPayloads);

  const paymentPayloads: any[] = [];
  let paySeq = 200001;
  const now = new Date();
  const paidCourses = courses.filter((c) => c.isPaid);
  const activeStudentCount = studentSpecs.filter((s) => !s.isBlocked).length;

  for (let monthOffset = 11; monthOffset >= 0; monthOffset--) {
    const progress = 11 - monthOffset;
    const countForMonth = 8 + Math.round(progress * 1.25) + (progress % 3);
    for (let j = 0; j < countForMonth; j++) {
      const course = paidCourses[(progress * 5 + j * 3) % paidCourses.length];
      const student = students[(progress * 3 + j * 2) % activeStudentCount];
      const dayOfMonth = Math.min(27, 1 + Math.floor((j * 26) / countForMonth));
      const paymentDate = new Date(
        now.getFullYear(),
        now.getMonth() - monthOffset,
        dayOfMonth,
        9 + (j % 12),
        15 + ((j * 7) % 40)
      );
      paymentPayloads.push({
        paymentId: `pi_seed_${paySeq++}`,
        studentId: student._id.toString(),
        courseId: course._id.toString(),
        amount: course.price,
        currency: 'inr',
        payment_method: 'card',
        status: 'succeeded',
        createdAt: paymentDate,
      });
    }
  }
  await Payment.insertMany(paymentPayloads);

  await Contact.insertMany(
    contactSpecs.map((c) => ({
      name: c.name,
      email: c.email,
      message: c.message,
      createdAt: daysAgo(c.daysAgo),
    }))
  );

  if (configKeys.REDIS_URL) {
    try {
      const redis = createClient({ url: configKeys.REDIS_URL });
      await redis.connect();
      await redis.flushDb();
      await redis.quit();
      console.log('Cleared Redis cache.');
    } catch (err) {
      console.warn('Could not clear Redis cache (non-fatal):', err);
    }
  }

  console.log('\nSeed completed successfully!');
  console.log(`- Categories:  ${categoryDocs.length}`);
  console.log(`- Instructors: ${instructors.length}`);
  console.log(`- Students:    ${students.length}`);
  console.log(`- Courses:     ${courses.length}`);
  console.log(`- Lessons:     ${lessons.length}`);
  console.log(`- Quizzes:     ${quizPayloads.length}`);
  console.log(`- Discussions: ${discussionPayloads.length}`);
  console.log(`- Payments:    ${paymentPayloads.length}`);
  console.log(`- Contacts:    ${contactSpecs.length}`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
