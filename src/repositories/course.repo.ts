import { Prisma } from '@prisma/client';
import { getTenantPrisma, prisma } from '../config/database';
import { ACTIVE_COURSE_WHERE, activeCourseWhereForBusiness } from '../constants/hierarchyFilters';
import { getTenantSchemaNameForBusiness } from './crossSchema.repo';

export interface CourseFindOptions {
  select?: Prisma.CourseSelect;
  include?: Prisma.CourseInclude;
  where?: Prisma.CourseWhereInput;
  orderBy?: Prisma.CourseOrderByWithRelationInput;
  skip?: number;
  take?: number;
}

export async function createCourse(data: Prisma.CourseUncheckedCreateInput) {
  return await prisma.course.create({
    data,
  });
}

export async function findCourseById(id: number, options: CourseFindOptions = {}) {
  const { where: _where, orderBy: _orderBy, skip: _skip, take: _take, ...findOptions } = options;
  return prisma.course.findUnique({
    where: { id },
    ...findOptions,
  });
}

export async function findCourseByName(name: string, examId: number) {
  return prisma.course.findFirst({
    where: { name, examId },
  });
}

export async function findCoursesByExamId(examId: number, options: CourseFindOptions = {}) {
  const { where, ...otherOptions } = options;
  return prisma.course.findMany({
    where: {
      examId,
      ...ACTIVE_COURSE_WHERE,
      ...where,
    },
    orderBy: options.orderBy || { name: 'asc' },
    ...otherOptions,
  });
}

export async function findCourseIdsByBusiness(businessId: number): Promise<number[]> {
  const schemaName = await getTenantSchemaNameForBusiness(businessId);
  const tenantPrisma = getTenantPrisma(schemaName);
  const courses = await tenantPrisma.course.findMany({
    where: activeCourseWhereForBusiness(businessId),
    select: { id: true },
  });
  return courses.map((course) => course.id);
}

export async function updateCourse(id: number, data: Prisma.CourseUpdateInput) {
  return await prisma.course.update({
    where: { id },
    data,
  });
}

export async function deleteCourse(id: number) {
  return prisma.course.delete({
    where: { id },
  });
}

export async function validateCourseIdsBelongToBusiness(
  businessId: number,
  courseIds: number[],
): Promise<boolean> {
  if (courseIds.length === 0) return true;
  const count = await prisma.course.count({
    where: {
      id: { in: courseIds },
      ...activeCourseWhereForBusiness(businessId),
    },
  });
  return count === courseIds.length;
}

/** A course in the current tenant schema that uses this thumbnail (`/uploads/courses/<file>`). */
export function findCourseByThumbnailPath(thumbnailPath: string) {
  return prisma.course.findFirst({
    where: { thumbnail: thumbnailPath },
    select: { id: true },
  });
}
