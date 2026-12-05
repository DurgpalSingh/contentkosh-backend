import { Prisma } from '@prisma/client';
import { BadRequestError } from '../errors/api.errors';

export type PdfTextHighlightJson = Prisma.JsonValue;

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

type PdfTextHighlightJsonObject = Prisma.JsonObject;
type PdfTextHighlightSnapshotRule = (snapshot: PdfTextHighlightJsonObject) => boolean;

const PDF_TEXT_HIGHLIGHT_SNAPSHOT_VALIDATION_RULES = new Map<string, PdfTextHighlightSnapshotRule>([
  ['Unsupported PDF highlight snapshot', (snapshot) =>
    snapshot.version !== PDF_TEXT_HIGHLIGHT_SNAPSHOT_VERSION],
  ['PDF highlight snapshot contains too many pages', (snapshot) =>
    isPdfTextHighlightJsonObject(snapshot.pages) && Object.keys(snapshot.pages).length > MAX_PAGE_NUMBER],
]);

function isPdfTextHighlightJsonObject(
  value: PdfTextHighlightJson | undefined
): value is PdfTextHighlightJsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isPdfTextHighlightJsonArray(value: PdfTextHighlightJson | undefined): value is Prisma.JsonArray {
  return Array.isArray(value);
}

function isJsonInteger(jsonValue: PdfTextHighlightJson | undefined): jsonValue is number {
  return typeof jsonValue === 'number' && Number.isInteger(jsonValue);
}

function isValidPdfTextHighlightRange(
  rangeValue: PdfTextHighlightJson,
  previousRangeEnd: number
): rangeValue is { start: number; end: number } {
  if (!isPdfTextHighlightJsonObject(rangeValue)) return false;
  const { start, end } = rangeValue;
  return isJsonInteger(start) &&
    isJsonInteger(end) &&
    start >= 0 &&
    end > start &&
    end <= MAX_TEXT_OFFSET &&
    start >= previousRangeEnd;
}

function assertPdfTextHighlightSnapshotRules(snapshot: PdfTextHighlightJsonObject): void {
  for (const [errorMessage, violatesRule] of PDF_TEXT_HIGHLIGHT_SNAPSHOT_VALIDATION_RULES) {
    if (violatesRule(snapshot)) throw new BadRequestError(errorMessage);
  }
}

function assertValidPdfTextHighlightSnapshot(
  snapshotValue: PdfTextHighlightJson
): asserts snapshotValue is PdfTextHighlightSnapshot {
  if (!isPdfTextHighlightJsonObject(snapshotValue)) {
    throw new BadRequestError('Invalid PDF highlight snapshot');
  }

  let serializedSnapshot: string | undefined;
  try {
    serializedSnapshot = JSON.stringify(snapshotValue);
  } catch {
    throw new BadRequestError('Invalid PDF highlight snapshot');
  }
  if (serializedSnapshot === undefined) {
    throw new BadRequestError('Invalid PDF highlight snapshot');
  }
  if (Buffer.byteLength(serializedSnapshot, 'utf8') > MAX_SNAPSHOT_BYTES) {
    throw new BadRequestError('PDF highlight snapshot is too large');
  }

  assertPdfTextHighlightSnapshotRules(snapshotValue);
  if (!isPdfTextHighlightJsonObject(snapshotValue.pages)) {
    throw new BadRequestError('Unsupported PDF highlight snapshot');
  }

  let totalRangeCount = 0;
  for (const [pageNumberKey, pageSnapshot] of Object.entries(snapshotValue.pages)) {
    if (
      !/^[1-9]\d*$/.test(pageNumberKey) ||
      Number(pageNumberKey) > MAX_PAGE_NUMBER ||
      !isPdfTextHighlightJsonObject(pageSnapshot) ||
      typeof pageSnapshot.textHash !== 'string' ||
      !/^[a-f0-9]{1,8}$/i.test(pageSnapshot.textHash) ||
      !isPdfTextHighlightJsonArray(pageSnapshot.ranges)
    ) {
      throw new BadRequestError('Invalid PDF highlight page data');
    }

    let previousRangeEnd = -1;
    for (const highlightRange of pageSnapshot.ranges) {
      totalRangeCount += 1;
      if (
        totalRangeCount > MAX_RANGES ||
        !isValidPdfTextHighlightRange(highlightRange, previousRangeEnd)
      ) {
        throw new BadRequestError('Invalid PDF highlight range data');
      }
      previousRangeEnd = highlightRange.end;
    }
  }
}

export function validatePdfTextHighlightSnapshot(
  snapshotValue: PdfTextHighlightJson
): PdfTextHighlightSnapshot {
  assertValidPdfTextHighlightSnapshot(snapshotValue);
  return snapshotValue;
}

export function createEmptyPdfTextHighlightSnapshot(): PdfTextHighlightSnapshot {
  return { version: PDF_TEXT_HIGHLIGHT_SNAPSHOT_VERSION, pages: {} };
}
