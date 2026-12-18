const { Application, APPLICATION_STATUSES, JOB_TYPES } = require('../models/Application');

/**
 * Escapes special regular expression characters from user search input.
 */
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @desc    Create a new placement application
 * @route   POST /api/applications
 */
const createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(req.sanitizedApplication);
    return res.status(201).json({
      success: true,
      message: 'Application added successfully.',
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Get all placement applications with optional search, filter, and sorting
 * @route   GET /api/applications
 */
const getApplications = async (req, res, next) => {
  try {
    const {
      search = '',
      status = '',
      jobType = '',
      sortBy = 'applicationDate',
      order = 'desc',
    } = req.query;

    const filter = {};

    if (typeof search === 'string' && search.trim()) {
      const safePattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ companyName: safePattern }, { jobRole: safePattern }];
    }

    if (
      typeof status === 'string' &&
      status.trim() &&
      status.trim() !== 'All' &&
      APPLICATION_STATUSES.includes(status.trim())
    ) {
      filter.status = status.trim();
    }

    if (
      typeof jobType === 'string' &&
      jobType.trim() &&
      jobType.trim() !== 'All' &&
      JOB_TYPES.includes(jobType.trim())
    ) {
      filter.jobType = jobType.trim();
    }

    const allowedSortFields = ['applicationDate', 'packageLPA', 'companyName', 'createdAt'];
    const resolvedSortField = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'applicationDate';
    const sortDirection = order === 'asc' ? 1 : -1;

    const applications = await Application.find(filter)
      .sort({ [resolvedSortField]: sortDirection, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Get aggregated dashboard statistics from MongoDB
 * @route   GET /api/applications/stats
 */
const getApplicationStats = async (req, res, next) => {
  try {
    const [summary] = await Application.aggregate([
      {
        $group: {
          _id: null,
          totalApplications: { $sum: 1 },
          uniqueCompanies: { $addToSet: { $toLower: '$companyName' } },
          appliedCompanies: {
            $sum: { $cond: [{ $eq: ['$status', 'Applied'] }, 1, 0] },
          },
          aptitudeCleared: {
            $sum: { $cond: [{ $eq: ['$status', 'Aptitude Cleared'] }, 1, 0] },
          },
          technicalRounds: {
            $sum: { $cond: [{ $eq: ['$status', 'Technical Round'] }, 1, 0] },
          },
          hrRounds: {
            $sum: { $cond: [{ $eq: ['$status', 'HR Round'] }, 1, 0] },
          },
          selectedCompanies: {
            $sum: { $cond: [{ $eq: ['$status', 'Selected'] }, 1, 0] },
          },
          rejectedApplications: {
            $sum: { $cond: [{ $eq: ['$status', 'Rejected'] }, 1, 0] },
          },
          averagePackageLPA: { $avg: '$packageLPA' },
          highestPackageLPA: { $max: '$packageLPA' },
        },
      },
    ]);

    const statusBreakdown = {
      Applied: summary?.appliedCompanies || 0,
      'Aptitude Cleared': summary?.aptitudeCleared || 0,
      'Technical Round': summary?.technicalRounds || 0,
      'HR Round': summary?.hrRounds || 0,
      Selected: summary?.selectedCompanies || 0,
      Rejected: summary?.rejectedApplications || 0,
    };

    const totalApplications = summary?.totalApplications || 0;
    const selectedCompanies = summary?.selectedCompanies || 0;
    const selectionRate =
      totalApplications > 0
        ? Number(((selectedCompanies / totalApplications) * 100).toFixed(1))
        : 0;

    return res.status(200).json({
      success: true,
      data: {
        totalApplications,
        uniqueCompaniesCount: summary?.uniqueCompanies?.length || 0,
        appliedCompanies: statusBreakdown.Applied,
        aptitudeCleared: statusBreakdown['Aptitude Cleared'],
        technicalRounds: statusBreakdown['Technical Round'],
        hrRounds: statusBreakdown['HR Round'],
        selectedCompanies,
        rejectedApplications: statusBreakdown.Rejected,
        averagePackageLPA: summary?.averagePackageLPA
          ? Number(summary.averagePackageLPA.toFixed(2))
          : 0,
        highestPackageLPA: summary?.highestPackageLPA || 0,
        selectionRate,
        statusBreakdown,
      },
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Get a single placement application by MongoDB ID
 * @route   GET /api/applications/:id
 */
const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id).lean();

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Update an existing placement application by ID
 * @route   PUT /api/applications/:id
 */
const updateApplication = async (req, res, next) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.sanitizedApplication,
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Application updated successfully.',
      data: updatedApplication,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Delete a placement application by ID
 * @route   DELETE /api/applications/:id
 */
const deleteApplication = async (req, res, next) => {
  try {
    const deletedApplication = await Application.findByIdAndDelete(
      req.params.id
    ).lean();

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Application deleted successfully.',
      data: { id: deletedApplication._id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationStats,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
