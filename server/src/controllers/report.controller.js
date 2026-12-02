import { reportService } from '../services/report.service.js';
import { createReportSchema } from '../validators/report.validator.js';

export async function listCategories(req, res, next) {
  try {
    const categories = await reportService.listCategories();
    return res.json({
      success: true,
      data: { categories },
    });
  } catch (err) {
    next(err);
  }
}

export async function createReport(req, res, next) {
  try {
    const data = createReportSchema.parse(req.body);
    const report = await reportService.createReport(req.user.userId, data);

    return res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: { report },
    });
  } catch (err) {
    next(err);
  }
}

export async function myReports(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));

    const result = await reportService.getMyReports(req.user.userId, { page, limit });

    return res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

export async function getReport(req, res, next) {
  try {
    const report = await reportService.getReportById(req.params.id, req.user.userId);
    return res.json({
      success: true,
      data: { report },
    });
  } catch (err) {
    next(err);
  }
}
