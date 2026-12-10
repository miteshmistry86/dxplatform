/**
 * Facts used by the privacy policy, terms of use and cookie policy.
 * Replace every [BRACKETED] placeholder before the pages go live, and have the
 * finished text reviewed by a qualified adviser.
 */
export const LEGAL = {
  /** Shown as "Last updated" on each page. Change it whenever the text changes. */
  lastUpdated: "10 December 2026",
  /** Stored with each sign-up as the version of the terms and privacy policy accepted. */
  version: "2026-12-10",
  tradingName: "Developer Exchange",
  companyLegalName: "[COMPANY LEGAL NAME]",
  registeredAddress: "[REGISTERED ADDRESS]",
  registeredIn: "[COUNTRY OF REGISTRATION, E.G. ENGLAND AND WALES]",
  companyNumber: "[COMPANY NUMBER]",
  icoRegistrationNumber: "[ICO REGISTRATION NUMBER]",
  privacyEmail: "[DATA PROTECTION CONTACT EMAIL]",
  euRepresentative: "[EU REPRESENTATIVE NAME AND ADDRESS, IF REQUIRED]",
  emailProvider: "[BUSINESS EMAIL PROVIDER, E.G. GOOGLE WORKSPACE OR MICROSOFT 365]",
  governingLaw: "[GOVERNING LAW, E.G. ENGLAND AND WALES]",
} as const;
