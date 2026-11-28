import { Response } from 'express';
import { ApiResponseHandler } from '../utils/apiResponse';
import { ValidationUtils } from '../utils/validation';
import { plainToInstance } from 'class-transformer';
import { CreateContentDto, CreateBulkContentDto, UpdateContentDto, ContentQueryDto } from '../dtos/content.dto';
import { ContentService } from '../services/content.service';
import { AuthRequest } from '../dtos/auth.dto';
import { handleControllerError } from '../utils/controllerErrorHandler';
import { uploadsFileStorage } from '../services/fileStorage.service';
import { pdfTextHighlightService } from '../services/pdfTextHighlight.service';

export class ContentController {
  private contentService: ContentService;

  constructor(contentService: ContentService) {
    this.contentService = contentService;
  }

  public createContent = async (req: AuthRequest, res: Response) => {
    try {
      // Get batchId from URL params and add to body for DTO validation
      const batchId = ValidationUtils.validateId(req.params.batchId, 'Batch ID');

      const contentData = plainToInstance(CreateContentDto, req.body);
      const user = req.user!;

      const content = await this.contentService.createContent(
        batchId,
        contentData,
        user
      );

      ApiResponseHandler.success(res, content, 'Content created successfully', 201);
    } catch (error) {
      handleControllerError(res, error, 'Failed to create content', 'Error creating content');
    }
  };

  public createContentsBulk = async (req: AuthRequest, res: Response) => {
    try {
      const batchId = ValidationUtils.validateId(req.params.batchId, 'Batch ID');
      const contentData = plainToInstance(CreateBulkContentDto, req.body);
      const user = req.user!;

      const contents = await this.contentService.createContentsBulk(batchId, contentData, user);

      ApiResponseHandler.success(res, contents, `${contents.length} content(s) created successfully`, 201);
    } catch (error) {
      handleControllerError(res, error, 'Failed to create contents', 'Error creating contents');
    }
  };

  public getContent = async (req: AuthRequest, res: Response) => {
    try {
      const id = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const user = req.user!;

      const content = await this.contentService.getContent(id, user);
      ApiResponseHandler.success(res, content, 'Content fetched successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to fetch content', 'Error fetching content');
    }
  };

  public getContentsByBatch = async (req: AuthRequest, res: Response) => {
    try {
      const batchId = ValidationUtils.validateId(req.params.batchId, 'Batch ID');
      const user = req.user!;
      const query = plainToInstance(ContentQueryDto, req.query);

      const result = await this.contentService.getContentsByBatch(
        batchId,
        query,
        user
      );

      ApiResponseHandler.success(res, result, 'Contents fetched successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to fetch contents', 'Error fetching contents');
    }
  };

  public updateContent = async (req: AuthRequest, res: Response) => {
    try {
      const id = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const contentData = plainToInstance(UpdateContentDto, req.body);
      const user = req.user!;

      const content = await this.contentService.updateContent(id, contentData, user);
      ApiResponseHandler.success(res, content, 'Content updated successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to update content', 'Error updating content');
    }
  };

  public deleteContent = async (req: AuthRequest, res: Response) => {
    try {
      const id = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const user = req.user!;

      await this.contentService.deleteContent(id, user);
      ApiResponseHandler.success(res, null, 'Content deleted successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to delete content', 'Error deleting content');
    }
  };

  public getContentFile = async (req: AuthRequest, res: Response) => {
    try {
      const id = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const user = req.user!;

      const contentFileDownload = await this.contentService.getContentFileDownload(id, user);
      await uploadsFileStorage.streamToResponse(res, contentFileDownload);

    } catch (error) {
      handleControllerError(res, error, 'Failed to get content file', 'Error getting content file');
    }
  };

  public getPdfTextHighlights = async (req: AuthRequest, res: Response) => {
    try {
      const contentId = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const snapshot = await pdfTextHighlightService.getSnapshot(contentId, req.user!);
      ApiResponseHandler.success(res, snapshot, 'PDF highlights fetched successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to fetch PDF highlights', 'Error fetching PDF highlights');
    }
  };

  public savePdfTextHighlights = async (req: AuthRequest, res: Response) => {
    try {
      const contentId = ValidationUtils.validateId(req.params.contentId, 'Content ID');
      const snapshot = await pdfTextHighlightService.saveSnapshot(contentId, req.body, req.user!);
      ApiResponseHandler.success(res, snapshot, 'PDF highlights saved successfully');
    } catch (error) {
      handleControllerError(res, error, 'Failed to save PDF highlights', 'Error saving PDF highlights');
    }
  };
}

export const contentController = new ContentController(new ContentService());
