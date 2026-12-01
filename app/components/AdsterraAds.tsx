// Adsterra ad units for deep-time-studio.com (website 6230043).
// Only Native Banner remains (ID 32488347). Popunder, Social Bar and
// Smartlink were removed 2026-12-01 — this component renders the banner only.

export default function AdsterraAds() {
  return (
    <div
      className="adsterra-slots"
      style={{ textAlign: "center", padding: "24px 16px 12px" }}
    >
      {/* Native Banner (NativeBanner_1, ID 32488347) — Adsterra: place exactly where the banner should display */}
      <script
        async
        data-cfasync="false"
        src="https://bauval.org/21/209d1a82ab3eb7568bdf844395b7fc8d"
      />
      <div id="container-209d1a82ab3eb7568bdf844395b7fc8d" />
    </div>
  );
}
