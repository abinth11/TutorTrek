import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import AppError from '../../../utils/appError';
import { CreateLessonInterface } from '../../../types/lesson';
import { CloudServiceInterface } from '@src/app/services/cloudServiceInterface';
import { QuizDbInterface } from '@src/app/repositories/quizDbRepository';
import { LessonDbRepositoryInterface } from '@src/app/repositories/lessonDbRepository';
import * as ffprobePath from 'ffprobe-static';
import ffmpeg from 'fluent-ffmpeg';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import crypto from 'crypto';

export const editLessonsU = async (
  media: Express.Multer.File[] | undefined,
  lessonId: string,
  instructorId: string | undefined,
  lesson: CreateLessonInterface,
  lessonDbRepository: ReturnType<LessonDbRepositoryInterface>,
  cloudService: ReturnType<CloudServiceInterface>,
  quizDbRepository: ReturnType<QuizDbInterface>
) => {
  if (!lesson) {
    throw new AppError('Data is not provided', HttpStatusCodes.BAD_REQUEST);
  }
  if (!instructorId) {
    throw new AppError(
      'Please provide an instructor id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  let isStudyMaterialUpdated = false,
    isLessonVideoUpdated = false;
  const oldLesson = await lessonDbRepository.getLessonById(lessonId);
  if (!oldLesson) {
    throw new AppError('Lesson not found', HttpStatusCodes.NOT_FOUND);
  }
  if (oldLesson.instructorId.toString() !== instructorId) {
    throw new AppError(
      'You are not authorized to edit this lesson',
      HttpStatusCodes.FORBIDDEN
    );
  }

  if (media?.length) {
    const videoFile = media.find((f) => f.mimetype?.startsWith('video/'));
    if (videoFile) {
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
        lesson.duration = parseFloat(videoDuration) || oldLesson.duration;
      } catch (error) {
        console.error('Error while getting video duration:', error);
      }
    }
  }

  const existingMedia = Array.isArray(oldLesson.media)
    ? oldLesson.media.map((m) => ({ key: m.key, name: m.name }))
    : [];
  const nextMedia = [...existingMedia];

  if (media && media.length > 0) {
    const uploadPromises = media.map(async (file) => {
      if (file.mimetype === 'application/pdf') {
        const studyMaterial = await cloudService.upload(file);
        const idx = nextMedia.findIndex((m) => m.name === 'materialFile');
        if (idx >= 0) nextMedia[idx] = studyMaterial;
        else nextMedia.push(studyMaterial);
        isStudyMaterialUpdated = true;
      } else {
        const lessonVideo = await cloudService.upload(file);
        const idx = nextMedia.findIndex((m) => m.name === 'lessonVideo');
        if (idx >= 0) nextMedia[idx] = lessonVideo;
        else nextMedia.push(lessonVideo);
        isLessonVideoUpdated = true;
      }
    });

    await Promise.all(uploadPromises);
  }
  lesson.media = nextMedia;

  const response = await lessonDbRepository.editLesson(lessonId, lesson);
  if (!response) {
    throw new AppError('Failed to edit lesson', HttpStatusCodes.BAD_REQUEST);
  }
  await quizDbRepository.editQuiz(lessonId, { questions: lesson.questions });
  if (response) {
    if (isLessonVideoUpdated && oldLesson?.media) {
      const videoObject = oldLesson.media.find(
        (item) => item.name === 'lessonVideo'
      );
      if (videoObject?.key && !videoObject.key.startsWith('http')) {
        await cloudService.removeFile(videoObject.key);
      }
    }
    if (isStudyMaterialUpdated && oldLesson?.media) {
      const materialObject = oldLesson.media.find(
        (item) => item.name === 'materialFile'
      );
      if (materialObject?.key && !materialObject.key.startsWith('http')) {
        await cloudService.removeFile(materialObject.key);
      }
    }
  }
};
