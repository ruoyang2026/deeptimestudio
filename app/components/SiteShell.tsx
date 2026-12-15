"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CommercialEntry from "./CommercialEntry";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCambrian = pathname === "/";
  const isIdentify = pathname === "/identify";
  const isArchive = pathname.startsWith("/archive") || pathname.startsWith("/species") || pathname.startsWith("/ammonites") || pathname.startsWith("/brachiopods");
  const isTrilobites = pathname.startsWith("/archive/trilobites") || pathname.startsWith("/species");
  const isAmmonites = pathname.startsWith("/archive/ammonites") || pathname.startsWith("/ammonites");
  const isBrachiopods = pathname.startsWith("/archive/brachiopods") || pathname.startsWith("/brachiopods");
  const isUpdates = pathname === "/updates";
  const isShop = pathname === "/shop";
  const isGuides = pathname.startsWith("/guides");
  const [archiveOpen, setArchiveOpen] = useState(false);

  // 进入 archive 相关页面时自动展开子菜单
  useEffect(() => {
    if (isArchive) setArchiveOpen(true);
  }, [isArchive]);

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
                </div>
              ) : null}
            </div>
            <Link href="/guides" className={`menu-item${isGuides ? " is-active" : ""}`}>
              Guides
            </Link>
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
              3,206 ammonite, trilobite and brachiopod species with real specimen photos, ages and find locations — free to browse, and identify your own find.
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
