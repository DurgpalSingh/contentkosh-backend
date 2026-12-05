import { BadRequestError } from '../../../src/errors/api.errors';
import { pdfTextHighlightService } from '../../../src/services/pdfTextHighlight.service';
import * as pdfTextHighlightRepo from '../../../src/repositories/pdfTextHighlight.repo';

jest.mock('../../../src/repositories/pdfTextHighlight.repo', () => ({
  findPdfTextHighlight: jest.fn(),
  savePdfTextHighlight: jest.fn(),
  deletePdfTextHighlight: jest.fn(),
}));

const user = { id: 17, businessId: 23, role: 'STUDENT', email: 'student@example.com' } as const;
const snapshot = {
  version: 1,
  pages: {
    '2': {
      textHash: 'ab12cd34',
      ranges: [{ start: 5, end: 12 }],
    },
  },
};

describe('PdfTextHighlightService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns an empty snapshot when the student has no saved highlights', async () => {
    jest.spyOn(pdfTextHighlightRepo, 'findPdfTextHighlight').mockResolvedValue(null);

    await expect(pdfTextHighlightService.getSnapshot(31, user)).resolves.toEqual({
      version: 1,
      pages: {},
    });
    expect(pdfTextHighlightRepo.findPdfTextHighlight).toHaveBeenCalledWith(17, 23, 31);
  });

  it('saves snapshots scoped to the authenticated student and business', async () => {
    await expect(pdfTextHighlightService.saveSnapshot(31, snapshot, user)).resolves.toEqual(snapshot);
    expect(pdfTextHighlightRepo.savePdfTextHighlight).toHaveBeenCalledWith(
      17,
      23,
      31,
      snapshot
    );
  });

  it('deletes the database record when the student removes all highlights', async () => {
    const emptySnapshot = { version: 1, pages: {} };

    await expect(pdfTextHighlightService.saveSnapshot(31, emptySnapshot, user)).resolves.toEqual(emptySnapshot);
    expect(pdfTextHighlightRepo.deletePdfTextHighlight).toHaveBeenCalledWith(17, 23, 31);
  });

  it('rejects invalid snapshots before writing them', async () => {
    await expect(
      pdfTextHighlightService.saveSnapshot(31, { version: 1, pages: { '1': { textHash: 'bad', ranges: [{ start: 5, end: 2 }] } } }, user)
    ).rejects.toBeInstanceOf(BadRequestError);
    expect(pdfTextHighlightRepo.savePdfTextHighlight).not.toHaveBeenCalled();
  });
});
