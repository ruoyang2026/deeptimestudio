// Adsterra ad units for deep-time-studio.com (website 6230043).
// Popunder + Social Bar scripts live in app/layout.tsx (head / end of body).
// This component renders the in-content units: Native Banner + Smartlink.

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
      <p style={{ marginTop: 12, fontSize: 12 }}>
        <a
          href="https://araplhn.org/4/911c71cf9846e9c3f1f9acc7ce26e748"
          target="_blank"
          rel="nofollow sponsored noopener"
        >
          Sponsored offers
        </a>
      </p>
    </div>
  );
}
