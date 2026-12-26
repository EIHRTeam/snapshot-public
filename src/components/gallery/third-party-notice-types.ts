export type DependencyScope = "runtime" | "development";

export type LegalDocument = {
  filename: string;
  text: string;
};

export type ThirdPartyPackage = {
  name: string;
  version: string;
  repository?: string;
  declaredLicense: string;
  license: string;
  licenseId: string;
  scopes: DependencyScope[];
  direct: boolean;
  notices: string[];
  legalDocuments: LegalDocument[];
};

export type NoticeGroup = {
  id: string;
  label: string;
  packages: ThirdPartyPackage[];
  additional: ThirdPartyPackage[];
};

export type LicenseTextRecord = {
  id: string;
  source: string;
  text: string;
} & (
  | { spdx: string; abbreviation?: string }
  | { spdx?: never; abbreviation: string }
);

export function licenseLabel(license: LicenseTextRecord) {
  return license.spdx ?? license.abbreviation;
}

export type ThirdPartyNoticesData = {
  generatedFrom: string;
  packages: ThirdPartyPackage[];
  licenses: LicenseTextRecord[];
};

export function licenseHref(id: string) {
  return `/copyright/${id}`;
}
