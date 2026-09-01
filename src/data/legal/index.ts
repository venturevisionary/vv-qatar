export type { LegalBlock, LegalDocument, LegalSection } from "./types";
export { LEGAL_LAST_UPDATED, legalContactBlocks, legalDocumentsNav, legalHero } from "./shared";
export { cookiePolicy } from "./cookie-policy";
export { privacyPolicy } from "./privacy-policy";
export { termsAndConditions } from "./terms-and-conditions";
export { refundPolicy } from "./refund-policy";

import type { LegalDocument } from "./types";
import { cookiePolicy } from "./cookie-policy";
import { privacyPolicy } from "./privacy-policy";
import { refundPolicy } from "./refund-policy";
import { termsAndConditions } from "./terms-and-conditions";

export const legalDocuments: LegalDocument[] = [
  privacyPolicy,
  cookiePolicy,
  termsAndConditions,
  refundPolicy,
];

export function getLegalDocument(path: string) {
  return legalDocuments.find((doc) => doc.path === path);
}
