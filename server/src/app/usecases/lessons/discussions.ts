import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import AppError from '../../../utils/appError';
import { AddDiscussionInterface } from '../../../types/discussion';
import { DiscussionDbInterface } from '../../../app/repositories/discussionDbRepository';

export const addDiscussionU = async (
  studentId: string | undefined,
  lessonId: string,
  discussion: AddDiscussionInterface,
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!discussion) {
    throw new AppError('Please provide data', HttpStatusCodes.BAD_REQUEST);
  }
  if (!studentId) {
    throw new AppError('user not found', HttpStatusCodes.BAD_REQUEST);
  }
  discussion.lessonId = lessonId;
  discussion.studentId = studentId;
  await discussionDbRepository.addDiscussion(discussion);
};

export const getDiscussionsByLessonU = async (
  lessonId: string,
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!lessonId) {
    throw new AppError(
      'Please provide a lesson id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const discussions = await discussionDbRepository.getDiscussionsByLesson(
    lessonId
  );
  return discussions;
};

export const editDiscussionU = async (
  discussionId: string,
  userId: string | undefined,
  message: string,
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!discussionId) {
    throw new AppError(
      'Please provide a discussion id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const existing = await discussionDbRepository.getDiscussionById(discussionId);
  if (!existing) {
    throw new AppError('Discussion not found', HttpStatusCodes.NOT_FOUND);
  }
  if (!userId || existing.studentId.toString() !== userId) {
    throw new AppError(
      'You are not authorized to edit this discussion',
      HttpStatusCodes.FORBIDDEN
    );
  }
  message = (message ?? '').trim();
  if (!message) {
    throw new AppError(
      'Please provide a valid message',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  await discussionDbRepository.editDiscussion(discussionId, message);
};

export const deleteDiscussionByIdU = async (
  discussionId: string,
  userId: string | undefined,
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!discussionId) {
    throw new AppError(
      'Please provide a discussion id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const existing = await discussionDbRepository.getDiscussionById(discussionId);
  if (!existing) {
    throw new AppError('Discussion not found', HttpStatusCodes.NOT_FOUND);
  }
  if (!userId || existing.studentId.toString() !== userId) {
    throw new AppError(
      'You are not authorized to delete this discussion',
      HttpStatusCodes.FORBIDDEN
    );
  }
  await discussionDbRepository.deleteDiscussionById(discussionId);
};

export const replyDiscussionU = async (
  discussionId: string,
  userId: string | undefined,
  reply: { studentId?: string; message: string },
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!discussionId) {
    throw new AppError(
      'Please provide a discussion id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  if (!userId) {
    throw new AppError('User not found', HttpStatusCodes.UNAUTHORIZED);
  }
  if (!reply || !reply.message?.trim()) {
    throw new AppError(
      'Please provide valid data',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  await discussionDbRepository.replyDiscussion(discussionId, {
    studentId: userId,
    message: reply.message.trim()
  });
};

export const getRepliesByDiscussionIdU = async (
  discussionId: string,
  discussionDbRepository: ReturnType<DiscussionDbInterface>
) => {
  if (!discussionId) {
    throw new AppError(
      'Please provide a discussion id',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const replies = await discussionDbRepository.getRepliesByDiscussionId(
    discussionId
  );
  return replies;
};
