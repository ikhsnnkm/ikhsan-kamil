import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { StoryContent } from "@/components/sections/StoryContent";

export const metadata: Metadata = {
  title: "Tentang Saya",
  description:
    "Latar belakang Ikhsan Kamil — fondasi Informatika, passion pada fullstack development, dan pola pikir rekayasa perangkat lunak.",
};

export default function StoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="Cerita Singkat Perjalanan Saya."
        description="Latar belakang, minat, dan prinsip teknis di balik setiap karya yang saya bangun."
      />
      <StoryContent />
    </>
  );
}
