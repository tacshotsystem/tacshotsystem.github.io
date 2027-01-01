# TacShotSystem Website

Official central hub for the **TacShotSystem** 8-app offline Android training ecosystem.

## Structure
- `index.html` — Central hub rendering the 8-app ecosystem grid from `apps-config.js`.
- `apps-config.js` — Single configuration file controlling which apps are active (clickable & full color) vs. inactive (greyed out).
- `tacshothud.html` — Dedicated TacShotHUD product page (also acts as the template for future app pages).
- `privacy.html` — Unified Google Play & Web Privacy Policy for all TacShotSystem apps.
- `styles.css` — Shared dark tactical theme.
- `assets/icons/` — Optimized PNG icons for TacShotSystem and all 8 apps.

## Deploying to GitHub Pages
1. Create a free GitHub Organization named `tacshotsystem`.
2. Inside it, create a public repository named `tacshotsystem.github.io`.
3. Upload the contents of this folder to the `main` branch.
4. In **Settings -> Pages**, verify source is set to `Deploy from a branch` (`main` / `/ (root)`).
5. Your Privacy Policy URL for Google Play will be `/privacy.html` on that domain.

## Activating Future Apps
When a new app (e.g., `TacShotNode`) is ready:
1. Open `apps-config.js` and change `active: false` to `active: true` for that app.
2. Duplicate `tacshothud.html` as `tacshotnode.html` and update its title, icon, and features.
3. Update `privacy.html` if the new app introduces any new permissions.
