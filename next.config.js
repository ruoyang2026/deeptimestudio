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
        permanent: true,
      })),
      // Trilobite collection path v2 (2026-12-16): retired v1 node cards
      // redirect to the nearest buyable v2 node; the species themselves
      // remain in the archive as alternates.
      ...[
        ["agnostus-pisiformis", "itagnostus-interstrictus"],
        ["kootenia-yui", "kootenia-sp"],
        ["isotelus-rex", "asaphus-expansus"],
        ["terataspis-grandis", "arctinurus-boltoni"],
        ["palaeoharpes-primigenius", "arctinurus-boltoni"],
        ["aulacopleura-koninckii", "gerastos-granulosus"],
      ].map(([from, to]) => ({
        source: `/collect/trilobites/${from}`,
        destination: `/collect/trilobites/${to}`,
        permanent: true,
      })),
      {
        source: "/periods/:slug",
        destination: "/guides",
        permanent: true,
      },
      // GSC 404 cleanup (2026-12-25 export): legacy pre-pivot sections.
      {
        source: "/triassic-marine/:slug",
        destination: "/guides/is-this-a-fossil-or-a-rock",
        permanent: true,
      },
      {
        source: "/archive/amphibians",
        destination: "/archive/trilobites",
        permanent: true,
      },
      {
        source: "/species",
        destination: "/archive/trilobites",
        permanent: true,
      },
      {
        source: "/fashion/:slug",
        destination: "/shop",
        permanent: true,
      },
      {
        source: "/fossil-fashion-design-inspiration",
        destination: "/shop",
        permanent: true,
      },
      // Shark gallery React keys once serialized "<src>-<index>" into the
      // RSC payload and Google crawled them as image URLs (…/01.webp-0).
      // The key is fixed; redirect the already-discovered fake URLs to
      // the real image so they resolve instead of 404ing.
      {
        source: "/images/shark-teeth/:slug/:file(\\d+\\.webp)-:idx(\\d+)",
        destination: "/images/shark-teeth/:slug/:file",
        permanent: true,
      },
      // Bare group roots and the old /compare section (2026-12-28 URL
      // hygiene): these 404 today and collect stray links/typos.
      ...[
        ["/ammonites", "/archive/ammonites"],
        ["/brachiopods", "/archive/brachiopods"],
        ["/trilobites", "/archive/trilobites"],
        ["/shark-teeth", "/archive/shark-teeth"],
        ["/dinosaurs", "/archive/dinosaurs"],
        ["/compare", "/guides"],
        ["/compare/ammonite-vs-nautilus", "/guides/ammonite-vs-nautilus"],
        ["/compare/brachiopod-vs-clam", "/guides/brachiopod-vs-clam"],
        [
          "/compare/ammonite-trilobite-brachiopod",
          "/guides/ammonite-trilobite-brachiopod",
        ],
      ].map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // Shopping tools promoted from demo (2026-12-25): old demo URLs
      // 308 to the production routes.
      {
        source: "/tools-demo",
        destination: "/tools",
        permanent: true,
      },
      {
        source: "/tools-demo/picker",
        destination: "/tools/best-picker",
        permanent: true,
      },
      {
        source: "/tools-demo/picker/:category/:dimension",
        destination: "/tools/best-picker/:category/:dimension",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
