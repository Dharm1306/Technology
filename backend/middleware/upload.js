const multer = require('multer');
const AppError = require('../utils/AppError');
const { env } = require('../config/env');
const { ALLOWED_MEDIA_MIME_TYPES } = require('../config/constants');

const storage = multer.memoryStorage();

const imageFileFilter = (req, file, cb) => {
  if (!ALLOWED_MEDIA_MIME_TYPES.includes(file.mimetype)) {
    return cb(
      new AppError(
        `Unsupported file type "${file.mimetype}". Only JPEG, PNG, WebP, AVIF, GIF, SVG, ICO, MP4, WebM, and MOV files are allowed.`,
        400,
        'INVALID_FILE_TYPE'
      ),
      false
    );
  }
  return cb(null, true);
};

const uploadMiddleware = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: Math.max(env.maxUploadFileSizeMb, 10) * 1024 * 1024,
    files: 10,
  },
});

const uploadSingleImage = uploadMiddleware.single('file');
const uploadMultipleImages = uploadMiddleware.array('files', 10);

module.exports = {
  uploadMiddleware,
  uploadSingleImage,
  uploadMultipleImages,
};
