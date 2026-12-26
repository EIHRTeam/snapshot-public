import { ThirdPartyNotices } from "@/components/gallery/ThirdPartyNotices";
import { getNoticeGroups } from "@/components/gallery/third-party-notices";

export const metadata = { title: "Third Party Notice" };

export default function ThirdPartyNoticesPage() {
  return <ThirdPartyNotices groups={getNoticeGroups()} />;
}
