import { Gallery } from "@/components/gallery/Gallery";
import { galleries } from "@/components/gallery/sample";

export const metadata = { title: "Weapons" };

export default function WeaponsPage() {
  return <Gallery section="weapons" characters={galleries.weapons} />;
}
