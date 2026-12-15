/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Legacy pre-pivot pages (dinosaur/period species pages) were removed
    // in the 2026 archive pivot but still earn search impressions for
    // tooth/fossil identification queries. Send that intent to the
    // identification guide instead of a 404.
    const legacySpecies = [
      "spinosaurus",
      "therizinosaurus",
      "carcharodontosaurus",
      "allosaurus",
      "ichthyosaurus",
      "triceratops",
      "parasaurolophus",
      "plesiosaurus",
      "nyctosaurus",
      "protoceratops",
      "tyrannosaurus-rex",
      "hallucigenia",
      "trilobite",
      "ammonite",
      "orthoceras",
      "megalodon",
      "crinoid",
    ];
    return [
      ...legacySpecies.map((slug) => ({
        source: `/species/${slug}`,
        destination:
          slug === "trilobite"
            ? "/guides/are-trilobites-rare"
            : slug === "ammonite"
              ? "/guides/ammonite-vs-nautilus"
              : "/guides/is-this-a-fossil-or-a-rock",
        permanent: false,
      })),
      {
        source: "/periods/:slug",
        destination: "/guides",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
