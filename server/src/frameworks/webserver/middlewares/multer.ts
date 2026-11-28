import multer from 'multer';
import AppError from '../../../utils/appError';
import HttpStatusCodes from '../../../constants/HttpStatusCodes';

const storage = multer.memoryStorage();

const ALLOWED_MIME_PREFIXES = ['image/', 'video/'];
const ALLOWED_MIME_TYPES = new Set(['application/pdf']);

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB per file
    files: 10
  },
  fileFilter: (_req, file, cb) => {
    const isAllowed =
      ALLOWED_MIME_TYPES.has(file.mimetype) ||
      ALLOWED_MIME_PREFIXES.some((prefix) => file.mimetype.startsWith(prefix));
    if (!isAllowed) {
      return cb(
        new AppError(
          `Unsupported file type: ${file.mimetype}`,
          HttpStatusCodes.BAD_REQUEST
        )
      );
    }
    cb(null, true);
  }
});

export default upload;

