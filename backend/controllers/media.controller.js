const Media = require('../models/Media');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendPaginated } = require('../utils/apiResponse');
const { buildQueryOptions, paginateQuery } = require('../utils/queryHelper');
const {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  findUnusedMedia,
} = require('../services/media.service');
const { recordActivity } = require('../services/activityLog.service');

const parseTags = (raw) => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean);
  return String(raw)
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
};

const saveUploadedMedia = async ({ file, folder, altText, tags, adminId }) => {
  const isVideo = file.mimetype.startsWith('video/');
  const result = await uploadBufferToCloudinary(file.buffer, {
    folder,
    originalname: file.originalname,
    resourceType: isVideo ? 'video' : 'auto',
  });

  return Media.create({
    url: result.secure_url,
    publicId: result.public_id,
    originalFilename: file.originalname,
    mimeType: file.mimetype,
    resourceType: result.resource_type || (isVideo ? 'video' : 'image'),
    format: result.format || '',
    bytes: result.bytes || file.size || 0,
    width: result.width || 0,
    height: result.height || 0,
    folder: folder || '',
    altText: altText || file.originalname,
    tags,
    uploadedBy: adminId,
  });
};

const uploadSingle = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('No image file provided in "file" field', 400, 'FILE_REQUIRED');
  }

  const folder = req.body.folder ? String(req.body.folder).trim() : 'general';
  const altText = req.body.altText ? String(req.body.altText).trim() : '';
  const tags = parseTags(req.body.tags);

  const media = await saveUploadedMedia({
    file: req.file,
    folder,
    altText,
    tags,
    adminId: req.admin._id,
  });

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPLOAD',
    module: 'media',
    targetId: media._id.toString(),
    targetSummary: media.originalFilename || media.publicId,
    req,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Image uploaded successfully',
    data: media,
  });
});

const uploadMultiple = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    throw new AppError('No image files provided in "files" field', 400, 'FILES_REQUIRED');
  }

  const folder = req.body.folder ? String(req.body.folder).trim() : 'general';
  const altText = req.body.altText ? String(req.body.altText).trim() : '';
  const tags = parseTags(req.body.tags);

  const uploaded = await Promise.all(
    req.files.map((file) =>
      saveUploadedMedia({
        file,
        folder,
        altText,
        tags,
        adminId: req.admin._id,
      })
    )
  );

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPLOAD',
    module: 'media',
    targetSummary: `Uploaded ${uploaded.length} images`,
    details: { ids: uploaded.map((m) => m._id) },
    req,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: `${uploaded.length} images uploaded successfully`,
    data: uploaded,
  });
});

const listMedia = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: ['originalFilename', 'altText', 'publicId', 'tags'],
    allowedFilters: ['folder', 'format'],
    defaultSort: '-createdAt',
  });

  const { items, pagination } = await paginateQuery(Media, {
    ...queryOpts,
    populate: { path: 'uploadedBy', select: 'name email' },
  });

  return sendPaginated(res, {
    message: 'Media library fetched successfully',
    data: items,
    pagination,
  });
});

const listUnusedMedia = asyncHandler(async (req, res) => {
  const unused = await findUnusedMedia();
  return sendSuccess(res, {
    message: 'Unused media items identified',
    data: unused,
    meta: { totalUnused: unused.length },
  });
});

const updateMediaMetadata = asyncHandler(async (req, res) => {
  const media = await Media.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!media) {
    throw new AppError('Media record not found', 404, 'NOT_FOUND');
  }

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPDATE',
    module: 'media',
    targetId: media._id.toString(),
    targetSummary: media.originalFilename || media.publicId,
    details: req.body,
    req,
  });

  return sendSuccess(res, {
    message: 'Media metadata updated successfully',
    data: media,
  });
});

const deleteMediaById = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) {
    throw new AppError('Media record not found', 404, 'NOT_FOUND');
  }

  await deleteFromCloudinary(media.publicId).catch(() => {});
  await media.deleteOne();

  await recordActivity({
    adminId: req.admin._id,
    action: 'DELETE',
    module: 'media',
    targetId: media._id.toString(),
    targetSummary: media.originalFilename || media.publicId,
    req,
  });

  return sendSuccess(res, {
    message: 'Media deleted successfully',
    data: { id: media._id },
  });
});

const deleteUnusedMedia = asyncHandler(async (req, res) => {
  const unused = await findUnusedMedia();
  let deletedCount = 0;

  for (const item of unused) {
    await deleteFromCloudinary(item.publicId).catch(() => {});
    await Media.deleteOne({ _id: item._id });
    deletedCount += 1;
  }

  await recordActivity({
    adminId: req.admin._id,
    action: 'CLEANUP',
    module: 'media',
    targetSummary: `Deleted ${deletedCount} unused media assets`,
    req,
  });

  return sendSuccess(res, {
    message: `Deleted ${deletedCount} unused media files`,
    data: { deletedCount },
  });
});

module.exports = {
  uploadSingle,
  uploadMultiple,
  listMedia,
  listUnusedMedia,
  updateMediaMetadata,
  deleteMediaById,
  deleteUnusedMedia,
};
