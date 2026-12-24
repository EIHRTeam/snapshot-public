import { Gallery } from "@/components/gallery/Gallery";
import { characters } from "@/components/gallery/sample";

export const metadata = { title: "Threats" };

export default function ThreatsPage() {
  return <Gallery section="threats" characters={characters} />;
}
