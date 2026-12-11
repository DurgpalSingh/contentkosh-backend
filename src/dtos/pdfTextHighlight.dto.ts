import { Prisma } from '@prisma/client';
import { BadRequestError } from '../errors/api.errors';

export type PdfTextHighlightJson = Prisma.JsonValue;

/** Version 1: offsets into pdf.js page text. */
export type PdfLegacyHighlightSnapshot = {
  version: 1;
  pages: Record<string, {
    textHash: string;
    ranges: Array<{ start: number; end: number }>;
  }>;
};

/** Version 2: character ranges on the page, with colour and note. */
export type PdfHighlightSnapshot = {
  version: 2;
  pages: Record<string, Array<{
    id: string;
    start: number;
    count: number;
    color: string;
    note?: string;
    text: string;
  }>>;
  /** Version 1 highlights that could not be located during conversion. */
  unmatched?: PdfLegacyHighlightSnapshot['pages'];
};

export type PdfTextHighlightSnapshot = PdfLegacyHighlightSnapshot | PdfHighlightSnapshot;

const LEGACY_SNAPSHOT_VERSION = 1;
const HIGHLIGHT_SNAPSHOT_VERSION = 2;
const HIGHLIGHT_COLORS = new Set(['yellow', 'green', 'blue', 'pink']);
const MAX_HIGHLIGHT_ID_LENGTH = 64;
const MAX_NOTE_LENGTH = 500;
const MAX_HIGHLIGHT_TEXT_LENGTH = 20000;
const MAX_SNAPSHOT_BYTES = 2 * 1024 * 1024;
const MAX_PAGE_NUMBER = 10000;
const MAX_RANGES = 50000;
const MAX_TEXT_OFFSET = 10000000;

type PdfTextHighlightJsonObject = Prisma.JsonObject;

function assertSnapshot(condition: boolean, errorMessage: string): asserts condition {
  if (!condition) throw new BadRequestError(errorMessage);
}

function isPdfTextHighlightJsonObject(
  value: PdfTextHighlightJson | undefined
): value is PdfTextHighlightJsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isJsonInteger(jsonValue: PdfTextHighlightJson | undefined): jsonValue is number {
  return typeof jsonValue === 'number' && Number.isInteger(jsonValue);
}

function isPageNumberKey(pageNumberKey: string): boolean {
  return /^[1-9]\d*$/.test(pageNumberKey) && Number(pageNumberKey) <= MAX_PAGE_NUMBER;
}

function isValidHighlight(value: PdfTextHighlightJson): boolean {
  if (!isPdfTextHighlightJsonObject(value)) return false;
  const { id, start, count, color, note, text } = value;
  return typeof id === 'string' && id.length > 0 && id.length <= MAX_HIGHLIGHT_ID_LENGTH &&
    isJsonInteger(start) && start >= 0 &&
    isJsonInteger(count) && count > 0 && start + count <= MAX_TEXT_OFFSET &&
    typeof color === 'string' && HIGHLIGHT_COLORS.has(color) &&
    (note === undefined || (typeof note === 'string' && note.length <= MAX_NOTE_LENGTH)) &&
    typeof text === 'string' && text.length <= MAX_HIGHLIGHT_TEXT_LENGTH;
}

/** Version 1 ranges are in order and do not overlap. */
function isValidLegacyRange(value: PdfTextHighlightJson, index: number, ranges: Prisma.JsonArray): boolean {
  if (!isPdfTextHighlightJsonObject(value)) return false;
  const { start, end } = value;
  const previous = ranges[index - 1] as { end: number } | undefined;
  return isJsonInteger(start) && isJsonInteger(end) &&
    start >= (previous?.end ?? 0) && end > start && end <= MAX_TEXT_OFFSET;
}

/** The highlights of one page, or null when the page is not shaped as its version requires. */
type PageEntriesReader = (page: PdfTextHighlightJson | undefined) => Prisma.JsonArray | null;

const readHighlights: PageEntriesReader = (page) => (Array.isArray(page) ? page : null);

const readLegacyRanges: PageEntriesReader = (page) =>
  isPdfTextHighlightJsonObject(page) &&
  typeof page.textHash === 'string' && /^[a-f0-9]{1,8}$/i.test(page.textHash) &&
  Array.isArray(page.ranges)
    ? page.ranges
    : null;

function assertValidPages(
  pages: PdfTextHighlightJson | undefined,
  readEntries: PageEntriesReader,
  isValidEntry: (value: PdfTextHighlightJson, index: number, entries: Prisma.JsonArray) => boolean
): void {
  assertSnapshot(isPdfTextHighlightJsonObject(pages), 'Invalid PDF highlight page data');
  const pageList = Object.entries(pages);
  assertSnapshot(pageList.length <= MAX_PAGE_NUMBER, 'PDF highlight snapshot contains too many pages');

  let totalEntryCount = 0;
  for (const [pageNumberKey, page] of pageList) {
    const entries = readEntries(page);
    assertSnapshot(isPageNumberKey(pageNumberKey) && entries !== null, 'Invalid PDF highlight page data');
    totalEntryCount += entries.length;
    assertSnapshot(totalEntryCount <= MAX_RANGES && entries.every(isValidEntry), 'Invalid PDF highlight data');
  }
}

const SNAPSHOT_VALIDATORS = new Map<PdfTextHighlightJson | undefined, (snapshot: PdfTextHighlightJsonObject) => void>([
  [LEGACY_SNAPSHOT_VERSION, (snapshot) => assertValidPages(snapshot.pages, readLegacyRanges, isValidLegacyRange)],
  [HIGHLIGHT_SNAPSHOT_VERSION, (snapshot) => {
    assertValidPages(snapshot.pages, readHighlights, isValidHighlight);
    assertValidPages(snapshot.unmatched ?? {}, readLegacyRanges, isValidLegacyRange);
  }],
]);

function assertValidPdfTextHighlightSnapshot(
  snapshotValue: PdfTextHighlightJson
): asserts snapshotValue is PdfTextHighlightSnapshot {
  assertSnapshot(isPdfTextHighlightJsonObject(snapshotValue), 'Invalid PDF highlight snapshot');
  assertSnapshot(
    Buffer.byteLength(JSON.stringify(snapshotValue), 'utf8') <= MAX_SNAPSHOT_BYTES,
    'PDF highlight snapshot is too large'
  );

  const validate = SNAPSHOT_VALIDATORS.get(snapshotValue.version);
  assertSnapshot(validate !== undefined, 'Unsupported PDF highlight snapshot');
  validate(snapshotValue);
}

export function validatePdfTextHighlightSnapshot(
  snapshotValue: PdfTextHighlightJson
): PdfTextHighlightSnapshot {
  assertValidPdfTextHighlightSnapshot(snapshotValue);
  return snapshotValue;
}

export function createEmptyPdfTextHighlightSnapshot(): PdfTextHighlightSnapshot {
  return { version: LEGACY_SNAPSHOT_VERSION, pages: {} };
}
