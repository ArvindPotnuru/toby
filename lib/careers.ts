/**
 * Shared rules for the careers application, imported by both the form and the
 * API route so the browser and the server agree on what is acceptable.
 */

/**
 * Roles an applicant can express interest in. These are interests, not posted
 * vacancies — the page is careful not to imply an opening exists.
 */
export const POSITIONS = [
  "Server",
  "Bartender",
  "Host/Hostess",
  "Busser",
  "Cook",
  "Dishwasher",
  "Other",
] as const;

export type Position = (typeof POSITIONS)[number];

/** Selecting this reveals a free-text field. */
export const OTHER_POSITION: Position = "Other";

export const MAX_FILES = 2;

/**
 * 2 MB per file and 4 MB across both, rather than the 5 MB a mail provider
 * would allow on its own. The ceiling here is the hosting platform: Vercel
 * caps a serverless function's request body at 4.5 MB, and the upload travels
 * through that function before it ever reaches the mail provider. Two 5 MB
 * files would be rejected by the platform before any of this code ran.
 */
export const MAX_FILE_BYTES = 2 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

export const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

/**
 * Matching MIME types. Extension is the primary check: browsers and operating
 * systems are inconsistent about the type they report for .doc in particular,
 * sometimes sending an empty string, so the type is treated as a secondary
 * signal rather than a gate.
 */
export const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

/**
 * Types to accept alongside the list above when the extension already checks
 * out. Plenty of clients report a Word document as a generic binary — or send
 * no type at all — so treating an unrecognised-but-generic type as a rejection
 * would turn away valid résumés. Anything specific and clearly wrong, such as
 * `image/png` or `text/plain`, is still refused.
 */
const GENERIC_MIME_TYPES = [
  "application/octet-stream",
  "application/binary",
  "application/download",
] as const;

export function isAcceptedMimeType(type: string): boolean {
  if (!type) return true;
  const all: readonly string[] = [
    ...ACCEPTED_MIME_TYPES,
    ...GENERIC_MIME_TYPES,
  ];
  return all.includes(type);
}

/** For the file input's `accept` attribute. */
export const FILE_ACCEPT_ATTRIBUTE = [
  ...ACCEPTED_EXTENSIONS,
  ...ACCEPTED_MIME_TYPES,
].join(",");

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_PHONE_LENGTH = 30;
export const MAX_OTHER_POSITION_LENGTH = 100;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Human-readable size, used in the upload hint and in error messages. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  const mb = bytes / (1024 * 1024);
  return `${Number.isInteger(mb) ? mb : mb.toFixed(1)} MB`;
}

/**
 * Accepts the shapes people actually type — "(862) 219-5198",
 * "862.219.5198", "+1 862 219 5198" — by counting digits rather than
 * enforcing one layout. 10 digits covers a US number, and the upper bound
 * leaves room for a country code.
 */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function hasAcceptedExtension(filename: string): boolean {
  const lower = filename.toLowerCase();
  return ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

/** The formats and limits, phrased once so the form and errors agree. */
export const UPLOAD_HINT = `PDF, DOC, or DOCX · up to ${MAX_FILES} files · ${formatBytes(
  MAX_FILE_BYTES
)} per file`;
