import type { Metadata } from "next";
import "../../styles/tools-demo.css";
import ToolsDemoShell from "../components/ToolsDemoShell";

// DEMO ONLY (2026-12-25): tools-first redesign preview. Not linked from
// the live site, noindex, does not touch the real homepage or SiteShell.
export const metadata: Metadata = {
  title: "Best Tools for Shopping Fossils — Prices, Picks & Live Listings | Deep Time Studio (Demo)",
  description:
    "The fossil shopping toolkit: what to buy, what to pay, and where it's listed right now — across 3,392 species with photos.",
  robots: { index: false, follow: false },
};

export default function ToolsDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ToolsDemoShell>{children}</ToolsDemoShell>;
}
