"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CommercialEntry from "./CommercialEntry";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCambrian = pathname === "/";
  const isIdentify = pathname === "/identify";
  const isArchive = pathname.startsWith("/archive") || pathname.startsWith("/species") || pathname.startsWith("/ammonites") || pathname.startsWith("/brachiopods") || pathname.startsWith("/shark-teeth");
  const isTrilobites = pathname.startsWith("/archive/trilobites") || pathname.startsWith("/species");
  const isAmmonites = pathname.startsWith("/archive/ammonites") || pathname.startsWith("/ammonites");
  const isBrachiopods = pathname.startsWith("/archive/brachiopods") || pathname.startsWith("/brachiopods");
  const isSharkTeeth = pathname.startsWith("/archive/shark-teeth") || pathname.startsWith("/shark-teeth");
  const isUpdates = pathname === "/updates";
  const isShop = pathname === "/shop";
  const isGuides = pathname.startsWith("/guides");
  const isCollect = pathname.startsWith("/collect");
  const isCollectTrilobites = pathname.startsWith("/collect/trilobites");
  const isCollectAmmonites = pathname.startsWith("/collect/ammonites");
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [collectOpen, setCollectOpen] = useState(false);

  // 进入 archive 相关页面时自动展开子菜单
  useEffect(() => {
    if (isArchive) setArchiveOpen(true);
  }, [isArchive]);

  // 进入 collection 相关页面时自动展开子菜单
  useEffect(() => {
    if (isCollect) setCollectOpen(true);
  }, [isCollect]);

  return (
    <div className="page-container">
      <aside className="sidebar-left">
        <div className="sidebar-left__top">
          <nav className="menu-nav" aria-label="Site navigation">
            <Link href="/" className={`menu-item${isCambrian ? " is-active" : ""}`}>
              Discovery
            </Link>
            <Link href="/identify" className={`menu-item${isIdentify ? " is-active" : ""}`}>
              Identify
            </Link>
            <div className="menu-group">
              <Link
                href="/archive/trilobites"
                className={`menu-item menu-item--parent${isArchive ? " is-active" : ""}`}
                onClick={() => setArchiveOpen((v) => !v)}
              >
                <span>Archive</span>
                <span className={`menu-caret${archiveOpen ? " is-open" : ""}`}>▾</span>
              </Link>
              {archiveOpen ? (
                <div className="menu-sub">
                  <Link
                    href="/archive/trilobites"
                    className={`menu-item menu-item--sub${isTrilobites ? " is-active" : ""}`}
                  >
                    1. Trilobite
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
                </div>
              ) : null}
            </div>
            <Link href="/guides" className={`menu-item${isGuides ? " is-active" : ""}`}>
              Guides
            </Link>
            <div className="menu-group">
              <Link
                href="/collect"
                className={`menu-item menu-item--parent${isCollect ? " is-active" : ""}`}
                onClick={() => setCollectOpen((v) => !v)}
              >
                <span>Collection</span>
                <span className={`menu-caret${collectOpen ? " is-open" : ""}`}>▾</span>
              </Link>
              {collectOpen ? (
                <div className="menu-sub">
                  <Link
                    href="/collect/trilobites"
                    className={`menu-item menu-item--sub${isCollectTrilobites ? " is-active" : ""}`}
                  >
                    1. Trilobites
                  </Link>
                  <Link
                    href="/collect/ammonites"
                    className={`menu-item menu-item--sub${isCollectAmmonites ? " is-active" : ""}`}
                  >
                    2. Ammonites
                  </Link>
                  <span className="menu-item menu-item--sub is-disabled" aria-disabled="true">
                    3. Shark Teeth · soon
                  </span>
                </div>
              ) : null}
            </div>
            <Link href="/shop" className={`menu-item${isShop ? " is-active" : ""}`}>
              Shop
            </Link>
            <Link href="/updates" className={`menu-item${isUpdates ? " is-active" : ""}`}>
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
              3,392 taxa — ammonites, trilobites, brachiopods and fossil shark teeth with real specimen photos, ages and find locations — free to browse, and identify your own find.
            </p>
            <p className="site-legal">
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
