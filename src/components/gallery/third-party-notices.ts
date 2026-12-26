import rawNotices from "../../data/third-party-notices.json";
import {
  licenseLabel,
  type LicenseTextRecord,
  type NoticeGroup,
  type ThirdPartyNoticesData,
} from "./third-party-notice-types";

const notices = rawNotices as unknown as ThirdPartyNoticesData;

export function getThirdPartyNotices() {
  return notices;
}

export function getNoticeGroups(): NoticeGroup[] {
  const groups = new Map<string, NoticeGroup>();
  for (const license of notices.licenses) {
    groups.set(license.id, {
      id: license.id,
      label: licenseLabel(license),
      packages: [],
      additional: [],
    });
  }
  for (const pkg of notices.packages) {
    const group = groups.get(pkg.licenseId)!;
    if (pkg.direct && pkg.scopes.includes("runtime")) {
      group.packages.push(pkg);
    } else {
      group.additional.push(pkg);
    }
  }

  // Lead with the licenses used directly by the app. Keep smaller groups
  // without direct runtime dependencies visible in full.
  const ordered = [...groups.values()].sort(
    (a, b) => b.packages.length - a.packages.length,
  );
  for (const group of ordered) {
    if (!group.packages.length) {
      group.packages = group.additional;
      group.additional = [];
    }
  }
  return ordered.filter((group) => group.packages.length > 0);
}

export function getLicenseText(id: string): LicenseTextRecord | undefined {
  return notices.licenses.find((license) => license.id === id);
}
