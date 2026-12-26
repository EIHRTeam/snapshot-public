import preview from "../../../.storybook/preview";
import { LicenseTextDocument } from "./LicenseTextDocument";
import { getLicenseText, getThirdPartyNotices } from "./third-party-notices";

function licenseArgs(id: string) {
  return {
    license: getLicenseText(id)!,
    packageCount: getThirdPartyNotices().packages.filter(
      (pkg) => pkg.licenseId === id,
    ).length,
  };
}

const meta = preview.meta({
  title: "Snapshot/LicenseTextDocument",
  component: LicenseTextDocument,
  parameters: { layout: "fullscreen" },
  args: licenseArgs("mit"),
});

export const LicenseText = meta.story({});
export const Apache = meta.story({ args: licenseArgs("apache-2.0") });
export const SimplifiedChinese = meta.story({
  args: { initialLanguage: "zh" },
});
