import SiteShell from "../components/SiteShell";

// Shopping tools (2026-12-25 redesign, promoted from /tools-demo).
// Pages live inside the main SiteShell frame; affiliate disclosure footer
// stays small per ePN/FTC requirements.
export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      {children}
      <footer className="td-footer">
        Affiliate disclosure: links to eBay are affiliate links — Deep Time
        Studio may earn a commission on qualifying purchases, at no extra
        cost to you. Prices are sampled asking prices, not valuations.
      </footer>
    </SiteShell>
  );
}
