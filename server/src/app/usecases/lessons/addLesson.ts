import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import AppError from '../../../utils/appError';
import { CreateLessonInterface } from '../../../types/lesson';
import { CloudServiceInterface } from '@src/app/services/cloudServiceInterface';
import { QuizDbInterface } from '@src/app/repositories/quizDbRepository';
import { LessonDbRepositoryInterface } from '@src/app/repositories/lessonDbRepository';
import { CourseDbRepositoryInterface } from '../../repositories/courseDbRepository';
import * as ffprobePath from 'ffprobe-static';
import ffmpeg from 'fluent-ffmpeg';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import crypto from 'crypto';

export const addLessonsU = async (
  media: Express.Multer.File[] | undefined,
  courseId: string | undefined,
  instructorId: string | undefined,
  lesson: CreateLessonInterface,
  lessonDbRepository: ReturnType<LessonDbRepositoryInterface>,
  cloudService: ReturnType<CloudServiceInterface>,
  quizDbRepository: ReturnType<QuizDbInterface>,
  courseDbRepository: ReturnType<CourseDbRepositoryInterface>
) => {
  if (!courseId) {
    throw new AppError(
      'Please provide a course id',
      HttpStatusCodes.BAD_REQUEST
    );
  }

  if (!instructorId) {
    throw new AppError(
      'Please provide an instructor id',
      HttpStatusCodes.BAD_REQUEST
    );
  }

  if (!lesson) {
    throw new AppError('Data is not provided', HttpStatusCodes.BAD_REQUEST);
  }

  const course = await courseDbRepository.getCourseById(courseId);
  if (!course) {
    throw new AppError('Course not found', HttpStatusCodes.NOT_FOUND);
  }
  if (course.instructorId.toString() !== instructorId) {
    throw new AppError(
      'You are not authorized to add lessons to this course',
      HttpStatusCodes.FORBIDDEN
    );
  }

  if (media && media.length > 0) {
    const videoFile =
      media.find((f) => f.mimetype?.startsWith('video/')) || media[0];
    const tempFilePath = path.join(
      os.tmpdir(),
      `tutortrek-${crypto.randomUUID()}.mp4`
    );
    fs.writeFileSync(tempFilePath, videoFile.buffer);

    const getVideoDuration = () =>
      new Promise<string>((resolve, reject) => {
        ffmpeg(tempFilePath)
          .setFfprobePath(ffprobePath.path)
          .ffprobe((err: Error | null, data: any) => {
            try {
              if (fs.existsSync(tempFilePath)) fs.unlinkSync(tempFilePath);
            } catch {
              // ignore cleanup errors
            }

            if (err) {
              console.error('Error while probing the video:', err);
              return reject(err);
            }

            const duration: string = String(data?.format?.duration ?? 0);
            resolve(duration);
          });
      });

    try {
      const videoDuration = await getVideoDuration();
      lesson.duration = parseFloat(videoDuration) || 0;
    } catch (error) {
      console.error('Error while getting video duration:', error);
    }
  }

  if (media && media.length > 0) {
    lesson.media = await Promise.all(
      media.map(async (files) => await cloudService.upload(files))
    );
  }
  const lessonId = await lessonDbRepository.addLesson(
    courseId,
    instructorId,
    lesson
  );
  if (!lessonId) {
    throw new AppError('Data is not provided', HttpStatusCodes.BAD_REQUEST);
  }
  const quiz = {
    courseId,
    lessonId: lessonId.toString(),
    questions: lesson.questions
  };
  await quizDbRepository.addQuiz(quiz);
};
