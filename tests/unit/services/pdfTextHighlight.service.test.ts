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

  describe('version 2', () => {
    const highlight = { id: 'a1', start: 4, count: 6, color: 'green', note: 'याद रखें', text: 'भारत' };
    const converted = { version: 2, pages: { '2': [highlight] } };
    const empty = { version: 2, pages: {} };

    it('saves converted highlights over the same record', async () => {
      await pdfTextHighlightService.saveSnapshot(31, converted, user);

      expect(pdfTextHighlightRepo.savePdfTextHighlight).toHaveBeenCalledWith(17, 23, 31, converted);
    });

    it('keeps a record that only holds unmatched old highlights', async () => {
      const onlyUnmatched = { ...empty, unmatched: snapshot.pages };

      await pdfTextHighlightService.saveSnapshot(31, onlyUnmatched, user);

      expect(pdfTextHighlightRepo.deletePdfTextHighlight).not.toHaveBeenCalled();
      expect(pdfTextHighlightRepo.savePdfTextHighlight).toHaveBeenCalledWith(17, 23, 31, onlyUnmatched);
    });

    it('deletes the record when nothing remains', async () => {
      await pdfTextHighlightService.saveSnapshot(31, empty, user);

      expect(pdfTextHighlightRepo.deletePdfTextHighlight).toHaveBeenCalledWith(17, 23, 31);
    });

    it.each([
      ['an unknown colour', { ...highlight, color: 'red' }],
      ['an empty range', { ...highlight, count: 0 }],
      ['a note over 500 characters', { ...highlight, note: 'a'.repeat(501) }],
    ])('rejects %s', async (_reason, invalid) => {
      await expect(
        pdfTextHighlightService.saveSnapshot(31, { version: 2, pages: { '1': [invalid] } }, user)
      ).rejects.toBeInstanceOf(BadRequestError);
      expect(pdfTextHighlightRepo.savePdfTextHighlight).not.toHaveBeenCalled();
    });
  });

  it('rejects invalid snapshots before writing them', async () => {
    await expect(
      pdfTextHighlightService.saveSnapshot(31, { version: 1, pages: { '1': { textHash: 'bad', ranges: [{ start: 5, end: 2 }] } } }, user)
    ).rejects.toBeInstanceOf(BadRequestError);
    expect(pdfTextHighlightRepo.savePdfTextHighlight).not.toHaveBeenCalled();
  });
});
