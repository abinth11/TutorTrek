import { NextFunction, Response } from 'express';
import { CustomRequest } from '@src/types/customRequest';
import { RedisClient } from '../../../app';

export function cachingMiddleware(redisClient: RedisClient, namespace?: string) {
  return async function (
    req: CustomRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      let cacheKey: string | undefined;

      if (namespace === 'student') {
        cacheKey = req.user?.Id ? `student:${req.user.Id}` : undefined;
      } else if (namespace === 'course-search') {
        const search =
          typeof req.query.search === 'string' ? req.query.search.trim() : '';
        const filter =
          typeof req.query.filter === 'string' ? req.query.filter.trim() : '';
        if (search || filter) {
          cacheKey = `course-search:${search}:${filter}`;
        }
      } else if (namespace) {
        cacheKey = namespace;
      }

      if (!cacheKey) {
        return next();
      }

      const data = await redisClient.get(cacheKey);
      if (!data) {
        return next();
      }
      res.json({ data: JSON.parse(data) });
    } catch {
      return next();
    }
  };
}
