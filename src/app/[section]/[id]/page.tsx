import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/Gallery";
import { galleries } from "@/components/gallery/sample";

export const dynamicParams = false;

type DetailProps = PageProps<"/[section]/[id]">;

export function generateStaticParams() {
  return Object.entries(galleries).flatMap(([section, items]) =>
    items.map(({ id }) => ({ section, id })),
  );
}

async function getDetail({ params }: DetailProps) {
  const { section, id } = await params;
  if (
    section !== "characters" &&
    section !== "weapons" &&
    section !== "threats"
  )
    notFound();
  const item = galleries[section].find((entry) => entry.id === id);
  if (!item) notFound();
  return { section, item } as const;
}

export async function generateMetadata(props: DetailProps) {
  const { item } = await getDetail(props);
  return { title: item.name.en };
}

export default async function DetailPage(props: DetailProps) {
  const { section, item } = await getDetail(props);
  return <Gallery section={section} detail={item} />;
}
