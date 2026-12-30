/**
 * TacShotSystem - Central Ecosystem Configuration
 * ------------------------------------------------
 * Maintenance Guide:
 * To activate an app when it launches:
 *   1. Change `active: false` to `active: true`
 *   2. Update `statusLabel` (e.g. "AVAILABLE", "FREE", "COMING SOON")
 *   3. Create `<id>.html` (copy tacshothud.html as a template)
 *   4. Add `playStoreUrl` once live on Google Play
 */

window.TACSHOT_CONFIG = {
  brandName: "TACSHOT SYSTEM",
  tagline: "100% Offline Tactical & Airsoft Training Ecosystem for Android",
  copyrightYear: "2026",
  links: {
    youtube: "https://www.youtube.com/@TacShotSystem",
    tiktok: "https://www.tiktok.com/@tacshotsystem",
    github: "https://tacshotsystem.github.io/",
    privacy: "privacy.html"
  },
  apps: [
    {
      id: "tacshothud",
      name: "TacShotHUD",
      role: "Flagship Shot Timer & Live HUD",
      icon: "assets/icons/tacshothud.png",
      accentColor: "#00FF66",
      active: true,
      statusLabel: "COMING SOON",
      url: "tacshothud.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotnode",
      name: "TacShotNode",
      role: "Free Target Cam & Reflex Node",
      icon: "assets/icons/tacshotnode.png",
      accentColor: "#00E5FF",
      active: false,
      statusLabel: "COMING SOON",
      url: "tacshotnode.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotmatch",
      name: "TacShotMatch",
      role: "IPSC/IDPA Scoring & Duel",
      icon: "assets/icons/tacshotmatch.png",
      accentColor: "#F59E0B",
      active: false,
      statusLabel: "IN DEVELOPMENT",
      url: "tacshotmatch.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotchrono",
      name: "TacShotChrono",
      role: "Ballistics, FPS & ROF",
      icon: "assets/icons/tacshotchrono.png",
      accentColor: "#FF6B00",
      active: false,
      statusLabel: "PLANNED",
      url: "tacshotchrono.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotmag",
      name: "TacShotMag",
      role: "Virtual Mag & Reload Trainer",
      icon: "assets/icons/tacshotmag.png",
      accentColor: "#FACC15",
      active: false,
      statusLabel: "PLANNED",
      url: "tacshotmag.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotzero",
      name: "TacShotZero",
      role: "Optic & Sight Zeroing",
      icon: "assets/icons/tacshotzero.png",
      accentColor: "#38BDF8",
      active: false,
      statusLabel: "PLANNED",
      url: "tacshotzero.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotops",
      name: "TacShotOps",
      role: "Tactical Field Map & Tracking",
      icon: "assets/icons/tacshotops.png",
      accentColor: "#D97706",
      active: false,
      statusLabel: "PLANNED",
      url: "tacshotops.html",
      playStoreUrl: ""
    },
    {
      id: "tacshotcast",
      name: "TacShotCast",
      role: "Dual-Cam PIP & Sharing",
      icon: "assets/icons/tacshotcast.png",
      accentColor: "#7C3AED",
      active: false,
      statusLabel: "PLANNED",
      url: "tacshotcast.html",
      playStoreUrl: ""
    }
  ]
};
