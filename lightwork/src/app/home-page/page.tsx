import { Suspense } from "react";
import type { Metadata } from "next";
import { getPreviewRef } from "@prismicio/next";
import HomeView from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Lightwork Clothing — Minimalist streetwear ordered directly via WhatsApp.",
};

async function HomePageContent() {
  const previewRef = await getPreviewRef();
  return <HomeView previewRef={previewRef} />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-neutral-950" />}>
      <HomePageContent />
    </Suspense>
  );
}
