const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const { env } = require('../config/env');
const AppError = require('../utils/AppError');
const Media = require('../models/Media');
const Company = require('../models/Company');
const HeroSection = require('../models/HeroSection');
const Project = require('../models/Project');
const Technology = require('../models/Technology');
const FreelancingPlatform = require('../models/FreelancingPlatform');
const Testimonial = require('../models/Testimonial');
const TeamMember = require('../models/TeamMember');
const Blog = require('../models/Blog');
const SEO = require('../models/SEO');
const AboutSection = require('../models/AboutSection');
const Service = require('../models/Service');
const HomepageSection = require('../models/HomepageSection');

const uploadBufferToCloudinary = (
  fileBuffer,
  { folder, originalname, resourceType = 'auto' }
) =>
  new Promise((resolve, reject) => {
    if (!isCloudinaryConfigured()) {
      return reject(
        new AppError(
          'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
          503,
          'CLOUDINARY_NOT_CONFIGURED'
        )
      );
    }

    const targetFolder = folder
      ? `${env.cloudinary.baseFolder}/${folder}`
      : env.cloudinary.baseFolder;

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: targetFolder,
        resource_type: resourceType,
        use_filename: true,
        unique_filename: true,
        filename_override: originalname,
      },
      (err, result) => {
        if (err) {
          return reject(
            new AppError(
              `Cloudinary upload failed: ${err.message}`,
              502,
              'CLOUDINARY_UPLOAD_FAILED'
            )
          );
        }
        return resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });

const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  if (!publicId || !isCloudinaryConfigured()) return null;
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};

/**
 * Collect every referenced image/video URL and publicId across content collections
 * to identify unused media safely.
 */
const collectReferencedAssets = async () => {
  const [
    companies,
    heroes,
    abouts,
    projects,
    services,
    technologies,
    platforms,
    testimonials,
    team,
    blogs,
    seos,
    sections,
  ] = await Promise.all([
    Company.find().select('logo favicon founder.image').lean(),
    HeroSection.find().select('backgroundImages backgroundVideos').lean(),
    AboutSection.find().select('founder.image images').lean(),
    Project.find().select('thumbnail screenshots videoUrl').lean(),
    Service.find().select('thumbnail').lean(),
    Technology.find().select('logo').lean(),
    FreelancingPlatform.find().select('logo').lean(),
    Testimonial.find().select('clientImage').lean(),
    TeamMember.find().select('profileImage').lean(),
    Blog.find().select('thumbnail author.avatarUrl').lean(),
    SEO.find().select('ogImage').lean(),
    HomepageSection.find().select('backgroundImage').lean(),
  ]);

  const usedUrls = new Set();
  const usedPublicIds = new Set();

  const register = (asset) => {
    if (!asset) return;
    if (typeof asset === 'string') {
      if (asset) usedUrls.add(asset);
      return;
    }
    if (asset.url) usedUrls.add(asset.url);
    if (asset.publicId) usedPublicIds.add(asset.publicId);
  };

  companies.forEach((c) => {
    register(c.logo);
    register(c.favicon);
    register(c.founder?.image);
  });
  heroes.forEach((h) => {
    (h.backgroundImages || []).forEach(register);
    (h.backgroundVideos || []).forEach((v) => register(v.url));
  });
  abouts.forEach((a) => {
    register(a.founder?.image);
    (a.images || []).forEach(register);
  });
  projects.forEach((p) => {
    register(p.thumbnail);
    register(p.videoUrl);
    (p.screenshots || []).forEach(register);
  });
  services.forEach((s) => register(s.thumbnail));
  technologies.forEach((t) => register(t.logo));
  platforms.forEach((p) => register(p.logo));
  testimonials.forEach((t) => register(t.clientImage));
  team.forEach((m) => register(m.profileImage));
  blogs.forEach((b) => {
    register(b.thumbnail);
    register(b.author?.avatarUrl);
  });
  seos.forEach((s) => register(s.ogImage));
  sections.forEach((s) => register(s.backgroundImage));

  return { usedUrls, usedPublicIds };
};

const findUnusedMedia = async () => {
  const [{ usedUrls, usedPublicIds }, allMedia] = await Promise.all([
    collectReferencedAssets(),
    Media.find().lean(),
  ]);

  return allMedia.filter(
    (item) => !usedUrls.has(item.url) && !usedPublicIds.has(item.publicId)
  );
};

module.exports = {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  collectReferencedAssets,
  findUnusedMedia,
};
