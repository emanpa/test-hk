import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HK Academy",
    short_name: "HK Academy",
    description:
      "Académie de football digitale francophone — accompagnement 360° avec Coach Hakim.",
    start_url: "/",
    display: "standalone",
    background_color: "#181717",
    theme_color: "#a62c2b",
    lang: "fr-CA",
    icons: [
      {
        src: "/media/hk-academy-logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
