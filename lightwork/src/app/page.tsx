import { Suspense } from "react";
import type { Metadata } from "next";
import { getPreviewRef } from "@prismicio/next";
import HomeView from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Lightwork Clothing | Minimalist Streetwear",
  description:
    "Heavyweight streetwear essentials ordered directly via WhatsApp. No online payment required.",
};

async function HomeContent() {
  const previewRef = await getPreviewRef();
  return <HomeView previewRef={previewRef} />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-neutral-950" />}>
      <HomeContent />
    </Suspense>
  );
}
