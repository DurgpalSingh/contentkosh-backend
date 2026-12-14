import { Prisma } from '@prisma/client';
import { IUser } from '../dtos/auth.dto';
import {
  createEmptyPdfTextHighlightSnapshot,
  PdfTextHighlightJson,
  PdfTextHighlightSnapshot,
  validatePdfTextHighlightSnapshot,
} from '../dtos/pdfTextHighlight.dto';
import * as pdfTextHighlightRepo from '../repositories/pdfTextHighlight.repo';
import { getContentBusinessId } from '../utils/content.utils';

export class PdfTextHighlightService {
  async getSnapshot(contentId: number, user: IUser): Promise<PdfTextHighlightSnapshot> {
    const businessId = getContentBusinessId(user);
    const data = await pdfTextHighlightRepo.findPdfTextHighlight(user.id, businessId, contentId);
    if (data === null) return createEmptyPdfTextHighlightSnapshot();
    return validatePdfTextHighlightSnapshot(data);
  }

  async saveSnapshot(
    contentId: number,
    value: PdfTextHighlightJson,
    user: IUser
  ): Promise<PdfTextHighlightSnapshot> {
    const businessId = getContentBusinessId(user);
    const snapshot = validatePdfTextHighlightSnapshot(value);

    const hasUnmatched = snapshot.version === 2 && Object.keys(snapshot.unmatched ?? {}).length > 0;
    if (Object.keys(snapshot.pages).length === 0 && !hasUnmatched) {
      await pdfTextHighlightRepo.deletePdfTextHighlight(user.id, businessId, contentId);
      return snapshot;
    }

    await pdfTextHighlightRepo.savePdfTextHighlight(
      user.id,
      businessId,
      contentId,
      snapshot as Prisma.InputJsonValue
    );
    return snapshot;
  }
}

export const pdfTextHighlightService = new PdfTextHighlightService();
