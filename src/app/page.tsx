import { Gallery } from "@/components/gallery/Gallery";
import { characters } from "@/components/gallery/sample";

export default function Home() {
  return <Gallery characters={characters} />;
}
