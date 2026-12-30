"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CommercialEntry from "./CommercialEntry";

// Nav structure (2026-12-25 shopping-tools redesign):
// "Shopping Tools" group title links to /tools home; three tools flat
// under it. Archive expandable by group; divider, then Guides (with
// Identify + Collector's Guide folded in) / Shop demoted.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTools = pathname === "/tools";
  const isBestPicker = pathname.startsWith("/tools/best-picker");
  const isPriceChecker = pathname.startsWith("/tools/price-checker");
  const isRarityRadar = pathname.startsWith("/tools/rarity-radar");
  const isIdentify = pathname === "/identify";
  const isArchive = pathname.startsWith("/archive") || pathname.startsWith("/species") || pathname.startsWith("/ammonites") || pathname.startsWith("/brachiopods") || pathname.startsWith("/shark-teeth") || pathname.startsWith("/dinosaurs");
  const isTrilobites = pathname.startsWith("/archive/trilobites") || pathname.startsWith("/species");
  const isAmmonites = pathname.startsWith("/archive/ammonites") || pathname.startsWith("/ammonites");
  const isBrachiopods = pathname.startsWith("/archive/brachiopods") || pathname.startsWith("/brachiopods");
  const isSharkTeeth = pathname.startsWith("/archive/shark-teeth") || pathname.startsWith("/shark-teeth");
  const isDinosaurs = pathname.startsWith("/archive/dinosaurs") || pathname.startsWith("/dinosaurs");
  const isUpdates = pathname === "/updates";
  const isShop = pathname === "/shop";
  const isGuides = pathname.startsWith("/guides") || pathname.startsWith("/collect") || isIdentify;
  const isCollectTrilobites = pathname.startsWith("/collect/trilobites");
  const isCollectAmmonites = pathname.startsWith("/collect/ammonites");
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);

  useEffect(() => {
    if (isArchive) setArchiveOpen(true);
  }, [isArchive]);

  useEffect(() => {
    if (isGuides) setGuidesOpen(true);
  }, [isGuides]);

  return (
    <div className="page-container">
      <aside className="sidebar-left">
        <div className="sidebar-left__top">
          <nav className="menu-nav" aria-label="Site navigation">
            <Link href="/" className={`menu-item${isHome ? " is-active" : ""}`}>
              Discovery
            </Link>
            <Link href="/tools" className={`td-nav-group td-nav-group--link${isTools ? " is-active" : ""}`}>
              🛠 Shopping Tools
            </Link>
            <Link href="/tools/best-picker" className={`menu-item${isBestPicker ? " is-active" : ""}`}>
              Best Picker
            </Link>
            <Link href="/tools/price-checker" className={`menu-item${isPriceChecker ? " is-active" : ""}`}>
              Price Checker
            </Link>
            <Link href="/tools/rarity-radar" className={`menu-item${isRarityRadar ? " is-active" : ""}`}>
              Rarity Radar
            </Link>

            <p className="td-nav-group">📚 Archive</p>
            <div className="menu-group">
              <Link
                href="/archive/trilobites"
                className={`menu-item menu-item--parent${isArchive ? " is-active" : ""}`}
                onClick={() => setArchiveOpen((v) => !v)}
              >
                <span>Browse species</span>
                <span className={`menu-caret${archiveOpen ? " is-open" : ""}`}>▾</span>
              </Link>
              {archiveOpen ? (
                <div className="menu-sub">
                  <Link
                    href="/archive/trilobites"
                    className={`menu-item menu-item--sub${isTrilobites ? " is-active" : ""}`}
                  >
                    1. Trilobites
                  </Link>
                  <Link
                    href="/archive/ammonites"
                    className={`menu-item menu-item--sub${isAmmonites ? " is-active" : ""}`}
                  >
                    2. Ammonites
                  </Link>
                  <Link
                    href="/archive/brachiopods"
                    className={`menu-item menu-item--sub${isBrachiopods ? " is-active" : ""}`}
                  >
                    3. Brachiopods
                  </Link>
                  <Link
                    href="/archive/shark-teeth"
                    className={`menu-item menu-item--sub${isSharkTeeth ? " is-active" : ""}`}
                  >
                    4. Shark Teeth
                  </Link>
                  <Link
                    href="/archive/dinosaurs"
                    className={`menu-item menu-item--sub${isDinosaurs ? " is-active" : ""}`}
                  >
                    5. Dinosaurs
                  </Link>
                </div>
              ) : null}
            </div>

            <hr className="td-nav-divider" />
            <div className="menu-group">
              <Link
                href="/guides"
                className={`menu-item menu-item--parent td-nav-dim${isGuides ? " is-active" : ""}`}
                onClick={() => setGuidesOpen((v) => !v)}
              >
                <span>Guides</span>
                <span className={`menu-caret${guidesOpen ? " is-open" : ""}`}>▾</span>
              </Link>
              {guidesOpen ? (
                <div className="menu-sub">
                  <Link href="/guides" className="menu-item menu-item--sub">
                    All guides
                  </Link>
                  {/* Identify folded into Guides; /identify route kept. */}
                  <Link
                    href="/identify"
                    className={`menu-item menu-item--sub${isIdentify ? " is-active" : ""}`}
                  >
                    Identify your fossil
                  </Link>
                  {/* Collector's Guide folded into Guides: evolution-tree
                      collection paths keep their URLs + SEO keywords. */}
                  <Link
                    href="/collect"
                    className={`menu-item menu-item--sub${pathname === "/collect" ? " is-active" : ""}`}
                  >
                    Collector&apos;s Guide
                  </Link>
                  <Link
                    href="/collect/trilobites"
                    className={`menu-item menu-item--sub${isCollectTrilobites ? " is-active" : ""}`}
                  >
                    Trilobite collection path
                  </Link>
                  <Link
                    href="/collect/ammonites"
                    className={`menu-item menu-item--sub${isCollectAmmonites ? " is-active" : ""}`}
                  >
                    Ammonite collection path
                  </Link>
                </div>
              ) : null}
            </div>
            <Link href="/shop" className={`menu-item td-nav-dim${isShop ? " is-active" : ""}`}>
              Shop
            </Link>
            <Link href="/updates" className={`menu-item td-nav-dim${isUpdates ? " is-active" : ""}`}>
              What&apos;s New
            </Link>
          </nav>
        </div>
        <div className="sidebar-bottom">
          <CommercialEntry />
          <div className="site-desc">
            <p className="site-desc__badge">Deep Time Studio · Paleo Visual Archive</p>
            <h2 className="site-desc__title">The Largest Visual Fossil Database</h2>
            <p className="site-desc__sub">
              3,724 taxa — ammonites, trilobites, brachiopods, fossil shark teeth and dinosaurs with real specimen photos, ages and find locations — free to browse, and identify your own find.
            </p>
            <p className="site-legal">
              <Link href="/about" className={pathname === "/about" ? " is-active" : ""}>
                About
              </Link>
              {" · "}
              <Link href="/contact" className={pathname === "/contact" ? " is-active" : ""}>
                Contact
              </Link>
              {" · "}
              <Link href="/terms" className={pathname === "/terms" ? " is-active" : ""}>
                Terms
              </Link>
              {" · "}
              <Link href="/privacy" className={pathname === "/privacy" ? " is-active" : ""}>
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  );
}
