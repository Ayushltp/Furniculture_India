import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CraftManifesto } from "@/components/home/CraftManifesto";
import { CollectionsEditorial } from "@/components/home/CollectionsEditorial";
import { FeaturedCatalog } from "@/components/home/FeaturedCatalog";
import { ThreeDPreviewSection } from "@/components/home/ThreeDPreviewSection";
import { StudioTeaser } from "@/components/home/StudioTeaser";
import { VideoShowcase } from "@/components/home/VideoShowcase";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CraftManifesto />
      <CollectionsEditorial />
      <FeaturedCatalog />
      <ThreeDPreviewSection />
      <StudioTeaser />
      <VideoShowcase />
    </>
  );
}
