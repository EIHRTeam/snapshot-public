import rawNotices from "../../data/third-party-notices.json";
import {
  licenseLabel,
  type LicenseTextRecord,
  type NoticeGroup,
  type ThirdPartyNoticesData,
} from "./third-party-notice-types";

const notices = rawNotices as unknown as ThirdPartyNoticesData;
const visiblePackageCount = 5;

export function getThirdPartyNotices() {
  return notices;
}

export function getNoticeGroups(data = notices): NoticeGroup[] {
  const groups = new Map<string, NoticeGroup>();
  for (const license of data.licenses) {
    groups.set(license.id, {
      id: license.id,
      label: licenseLabel(license),
      packages: [],
      additional: [],
    });
  }
  for (const pkg of data.packages) {
    const group = groups.get(pkg.licenseId)!;
    if (pkg.direct && pkg.scopes.includes("runtime")) {
      group.packages.push(pkg);
    } else {
      group.additional.push(pkg);
    }
  }

  // Rank by direct runtime usage before applying the same limit to every group.
  const ordered = [...groups.values()].sort(
    (a, b) => b.packages.length - a.packages.length,
  );
  for (const group of ordered) {
    const entries = [...group.packages, ...group.additional];
    group.packages = entries.slice(0, visiblePackageCount);
    group.additional = entries.slice(visiblePackageCount);
  }
  return ordered.filter((group) => group.packages.length > 0);
}

export function getLicenseText(id: string): LicenseTextRecord | undefined {
  return notices.licenses.find((license) => license.id === id);
}
