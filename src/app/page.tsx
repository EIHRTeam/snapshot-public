import { Gallery } from "@/components/gallery/Gallery";
import { galleries } from "@/components/gallery/sample";

export default function Home() {
  return <Gallery characters={galleries.characters} />;
}
