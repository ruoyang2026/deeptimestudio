"use client";

// DEMO ONLY: proposed left-nav structure (2026-12-25 redesign).
// Shopping Tools flat at top level; Archive expandable; Identify/Guides/Shop
// demoted below a divider. Collector's Guide folds into Guides (evolution
// tree + collect SEO pages stay reachable, nothing deleted).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function ToolsDemoShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [archiveOpen, setArchiveOpen] = useState(true);
  const [guidesOpen, setGuidesOpen] = useState(false);

  return (
    <div className="page-container">
      <aside className="sidebar-left">
        <div className="sidebar-left__top">
          <nav className="menu-nav" aria-label="Shopping tools navigation (demo)">
            <p className="td-nav-group">🛠 Shopping Tools</p>
            <Link
              href="/tools-demo/picker"
              className={`menu-item${pathname === "/tools-demo/picker" ? " is-active" : ""}`}
            >
              First Fossil Picker
            </Link>
            <span className="menu-item is-disabled" aria-disabled="true">
              Price Checker · soon
            </span>
            <span className="menu-item is-disabled" aria-disabled="true">
              Rarity Radar · soon
            </span>

            <p className="td-nav-group">📚 Archive</p>
            <div className="menu-group">
              <button
                type="button"
                className="menu-item menu-item--parent td-nav-btn"
                onClick={() => setArchiveOpen((v) => !v)}
              >
                <span>Browse species</span>
                <span className={`menu-caret${archiveOpen ? " is-open" : ""}`}>▾</span>
              </button>
              {archiveOpen ? (
                <div className="menu-sub">
                  <Link href="/archive/trilobites" className="menu-item menu-item--sub">
                    1. Trilobites
                  </Link>
                  <Link href="/archive/ammonites" className="menu-item menu-item--sub">
                    2. Ammonites
                  </Link>
                  <Link href="/archive/brachiopods" className="menu-item menu-item--sub">
                    3. Brachiopods
                  </Link>
                  <Link href="/archive/shark-teeth" className="menu-item menu-item--sub">
                    4. Shark Teeth
                  </Link>
                </div>
              ) : null}
            </div>

            <hr className="td-nav-divider" />
            <Link href="/identify" className="menu-item td-nav-dim">
              Identify
            </Link>
            <div className="menu-group">
              <button
                type="button"
                className="menu-item menu-item--parent td-nav-btn td-nav-dim"
                onClick={() => setGuidesOpen((v) => !v)}
              >
                <span>Guides</span>
                <span className={`menu-caret${guidesOpen ? " is-open" : ""}`}>▾</span>
              </button>
              {guidesOpen ? (
                <div className="menu-sub">
                  <Link href="/guides" className="menu-item menu-item--sub">
                    All guides
                  </Link>
                  {/* Collector's Guide folded into Guides: evolution-tree
                      collection paths keep their URLs + SEO keywords. */}
                  <Link href="/collect/trilobites" className="menu-item menu-item--sub">
                    Trilobite collection path
                  </Link>
                  <Link href="/collect/ammonites" className="menu-item menu-item--sub">
                    Ammonite collection path
                  </Link>
                </div>
              ) : null}
            </div>
            <Link href="/shop" className="menu-item td-nav-dim">
              Shop
            </Link>
          </nav>
        </div>
        <div className="sidebar-bottom">
          <div className="site-desc">
            <p className="site-desc__badge">Deep Time Studio · Demo</p>
            <p className="site-desc__sub">
              3,392 taxa with real specimen photos — the database behind the
              shopping tools.
            </p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {children}
        <footer className="td-footer">
          Affiliate disclosure: links to eBay are affiliate links — Deep Time
          Studio may earn a commission on qualifying purchases, at no extra
          cost to you. Prices are sampled asking prices, not valuations.
        </footer>
      </main>
    </div>
  );
}
