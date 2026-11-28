import { BadRequestError } from '../errors/api.errors';

export type PdfTextHighlightSnapshot = {
  version: number;
  pages: Record<string, {
    textHash: string;
    ranges: Array<{ start: number; end: number }>;
  }>;
};

const PDF_TEXT_HIGHLIGHT_SNAPSHOT_VERSION = 1;
const MAX_SNAPSHOT_BYTES = 2 * 1024 * 1024;
const MAX_PAGE_NUMBER = 10000;
const MAX_RANGES = 50000;
const MAX_TEXT_OFFSET = 10000000;

export function validatePdfTextHighlightSnapshot(value: unknown): PdfTextHighlightSnapshot {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new BadRequestError('Invalid PDF highlight snapshot');
  }

  let serialized: string;
  try {
    serialized = JSON.stringify(value);
  } catch {
    throw new BadRequestError('Invalid PDF highlight snapshot');
  }
  if (Buffer.byteLength(serialized, 'utf8') > MAX_SNAPSHOT_BYTES) {
    throw new BadRequestError('PDF highlight snapshot is too large');
  }

  const snapshot = value as Partial<PdfTextHighlightSnapshot>;
  if (
    snapshot.version !== PDF_TEXT_HIGHLIGHT_SNAPSHOT_VERSION ||
    !snapshot.pages ||
    typeof snapshot.pages !== 'object' ||
    Array.isArray(snapshot.pages)
  ) {
    throw new BadRequestError('Unsupported PDF highlight snapshot');
  }

  const pageEntries = Object.entries(snapshot.pages);
  if (pageEntries.length > MAX_PAGE_NUMBER) {
    throw new BadRequestError('PDF highlight snapshot contains too many pages');
  }

  let rangeCount = 0;
  for (const [pageNumber, page] of pageEntries) {
    if (
      !/^[1-9]\d*$/.test(pageNumber) ||
      Number(pageNumber) > MAX_PAGE_NUMBER ||
      !page ||
      typeof page.textHash !== 'string' ||
      !/^[a-f0-9]{1,8}$/i.test(page.textHash) ||
      !Array.isArray(page.ranges)
    ) {
      throw new BadRequestError('Invalid PDF highlight page data');
    }

    let previousEnd = -1;
    for (const range of page.ranges) {
      rangeCount += 1;
      if (
        rangeCount > MAX_RANGES ||
        !range ||
        !Number.isInteger(range.start) ||
        !Number.isInteger(range.end) ||
        range.start < 0 ||
        range.end <= range.start ||
        range.end > MAX_TEXT_OFFSET ||
        range.start < previousEnd
      ) {
        throw new BadRequestError('Invalid PDF highlight range data');
      }
      previousEnd = range.end;
    }
  }

  return snapshot as PdfTextHighlightSnapshot;
}

export function createEmptyPdfTextHighlightSnapshot(): PdfTextHighlightSnapshot {
  return { version: PDF_TEXT_HIGHLIGHT_SNAPSHOT_VERSION, pages: {} };
}
