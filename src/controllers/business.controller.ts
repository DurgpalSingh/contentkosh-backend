import { Request, Response, NextFunction } from 'express';
import { ApiResponseHandler } from '../utils/apiResponse';
import logger from '../utils/logger';
import { BadRequestError } from '../errors/api.errors';
import { toBusinessCreateInput } from '../utils/business.utils';
import { BusinessService } from '../services/business.service';
import { AuthRequest } from '../dtos/auth.dto';
import { CreateBusinessDto, UpdateBusinessDto } from '../dtos/business.dto';

export const createBusiness = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dto = req.body as CreateBusinessDto;
    const user = req.user;
    logger.info(`Creating business: ${dto.instituteName} for user: ${user?.id}`);

    if (!user) {
      throw new BadRequestError('User context required');
    }

    const businessData = toBusinessCreateInput(dto);

    const business = await BusinessService.createBusiness(businessData, user.id);

    logger.info(`Business created successfully: ${business.instituteName}`);

    ApiResponseHandler.success(res, business, 'Business created successfully', 201);
  } catch (error) {
    logger.error(`Error creating business: ${error}`);
    next(error);
  }
};

function getBusinessIdFromRequest(req: Request): number {
  const id = Number(req.params.id);
  if (Number.isInteger(id) && id > 0) {
    return id;
  }
  throw new BadRequestError('Business ID is required');
}

export const getBusiness = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getBusinessIdFromRequest(req);
    logger.info(`Fetching business with ID: ${id}`);
    const business = await BusinessService.getBusinessById(id);

    logger.info(`Business fetched successfully: ${business.instituteName}`);
    ApiResponseHandler.success(res, business, 'Business fetched successfully');
  } catch (error) {
    logger.error(`Error fetching business with ID ${req.params.id}: ${error}`);
    next(error);
  }
};

export const getBusinessBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    logger.info(`Fetching business with slug: ${slug}`);
    if (!slug) {
      throw new BadRequestError('Slug is required');
    }
    const business = await BusinessService.getBusinessBySlug(slug);
    logger.info(`Business fetched successfully: ${business.instituteName}`);
    ApiResponseHandler.success(res, business, 'Business fetched successfully');
  } catch (error) {
    logger.error(`Error fetching business with slug ${req.params.slug}: ${error}`);
    next(error);
  }
};

export const getBusinessLoginBrandingBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    logger.info(`Fetching public login branding for business slug: ${slug}`);
    if (!slug) {
      throw new BadRequestError('Slug is required');
    }
    const business = await BusinessService.getBusinessBySlug(slug);
    ApiResponseHandler.success(
      res,
      {
        instituteName: business.instituteName,
        slug: business.slug,
        logo: business.logo,
        tagline: business.tagline,
      },
      'Business login branding fetched successfully',
    );
  } catch (error) {
    logger.error(`Error fetching public login branding for business slug ${req.params.slug}: ${error}`);
    next(error);
  }
};

export const checkBusinessSlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    logger.info(`Checking business slug availability: ${slug}`);
    if (!slug) {
      throw new BadRequestError('Slug is required');
    }
    const exists = await BusinessService.checkSlugExists(slug);
    ApiResponseHandler.success(res, { exists }, 'Slug check successful');
  } catch (error) {
    logger.error(`Error checking business slug ${req.params.slug}: ${error}`);
    next(error);
  }
};

export const updateBusiness = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const id = getBusinessIdFromRequest(req);
    logger.info(`Updating business with ID: ${id}`);
    const { logo_url, phone, ...otherData } = req.body;

    const updateData = {
      ...otherData,
      ...(logo_url && { logo: logo_url }),
      ...(phone && { contactNumber: phone })
    };

    const business = await BusinessService.updateBusiness(id, updateData);

    logger.info(`Business updated successfully: ${business.instituteName}`);

    ApiResponseHandler.success(res, business, 'Business updated successfully');
  } catch (error) {
    logger.error(`Error updating business with ID ${req.params.id}: ${error}`);
    next(error);
  }
};

export const deleteBusiness = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const id = getBusinessIdFromRequest(req);
    logger.info(`Deleting business with ID: ${id}`);
    await BusinessService.deleteBusiness(id);
    logger.info(`Business deleted successfully with ID: ${id}`);
    ApiResponseHandler.success(res, null, 'Business deleted successfully');
  } catch (error) {
    logger.error(`Error deleting business with ID ${req.params.id}: ${error}`);
    next(error);
  }
};
