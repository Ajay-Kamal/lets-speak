// manifest.ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Let's Speak with Surendra",
    short_name: "Let's Speak",
    description: "Structured English and Hindi courses with expert mentors.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
  };
}