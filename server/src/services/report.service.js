import { prisma } from '../lib/prisma.js';

const DEFAULT_CATEGORIES = [
  { name: 'Pothole', description: 'Road surface holes and depressions', icon: 'warning', sortOrder: 1 },
  { name: 'Crack', description: 'Surface cracks and fissures', icon: 'linear_scale', sortOrder: 2 },
  { name: 'Debris', description: 'Obstacles, garbage, or fallen objects on road', icon: 'delete', sortOrder: 3 },
  { name: 'Flooding', description: 'Standing water or drainage issues', icon: 'water_drop', sortOrder: 4 },
  { name: 'Signage', description: 'Missing, damaged or obstructed signs', icon: 'signpost', sortOrder: 5 },
  { name: 'Streetlight', description: 'Broken or non-working street lights', icon: 'lightbulb', sortOrder: 6 },
  { name: 'Other', description: 'Other road-related issues', icon: 'more_horiz', sortOrder: 99 },
];

export class ReportService {
  async ensureCategories() {
    const count = await prisma.category.count();
    if (count === 0) {
      await prisma.category.createMany({ data: DEFAULT_CATEGORIES });
    }
  }

  async listCategories() {
    await this.ensureCategories();
    return prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        name: true,
        description: true,
        icon: true,
      },
    });
  }

  async createReport(userId, data) {
    const category = await prisma.category.findFirst({
      where: { id: data.categoryId, isActive: true },
    });
    if (!category) {
      throw new Error('CATEGORY_NOT_FOUND');
    }

    const report = await prisma.report.create({
      data: {
        reporterId: userId,
        categoryId: data.categoryId,
        title: data.title,
        description: data.description,
        latitude: data.latitude,
        longitude: data.longitude,
        address: data.address,
        photoUrl: data.photoUrl,
        priority: data.priority || 'medium',
        status: 'pending',
        statusHistory: {
          create: {
            newStatus: 'pending',
            changedById: userId,
            note: 'Report submitted by citizen',
          },
        },
      },
      include: {
        category: { select: { id: true, name: true, icon: true } },
      },
    });

    return report;
  }

  async getMyReports(userId, { page = 1, limit = 20 } = {}) {
    const skip = (page - 1) * limit;

    const [reports, total] = await Promise.all([
      prisma.report.findMany({
        where: { reporterId: userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          category: { select: { id: true, name: true, icon: true } },
        },
      }),
      prisma.report.count({ where: { reporterId: userId } }),
    ]);

    return {
      reports,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async getReportById(id, userId) {
    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true, icon: true } },
        statusHistory: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            changedBy: { select: { id: true, fullName: true, role: true } },
          },
        },
      },
    });

    if (!report) {
      throw new Error('REPORT_NOT_FOUND');
    }

    // Citizens can only view their own reports for now
    if (report.reporterId !== userId) {
      throw new Error('FORBIDDEN');
    }

    return report;
  }
}

export const reportService = new ReportService();
