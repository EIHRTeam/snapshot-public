import { notFound } from "next/navigation";
import { LicenseTextDocument } from "@/components/gallery/LicenseTextDocument";
import { licenseLabel } from "@/components/gallery/third-party-notice-types";
import {
  getLicenseText,
  getThirdPartyNotices,
} from "@/components/gallery/third-party-notices";

export const dynamicParams = false;

type LicensePageProps = {
  params: Promise<{ license: string }>;
};

export function generateStaticParams() {
  return getThirdPartyNotices().licenses.map(({ id }) => ({ license: id }));
}

export async function generateMetadata({ params }: LicensePageProps) {
  const { license: id } = await params;
  const license = getLicenseText(id);
  return { title: license ? licenseLabel(license) : "License" };
}

export default async function LicensePage({ params }: LicensePageProps) {
  const { license: id } = await params;
  const license = getLicenseText(id);
  if (!license) notFound();

  const packageCount = getThirdPartyNotices().packages.filter(
    (softwarePackage) => softwarePackage.licenseId === license.id,
  ).length;

  return <LicenseTextDocument license={license} packageCount={packageCount} />;
}
